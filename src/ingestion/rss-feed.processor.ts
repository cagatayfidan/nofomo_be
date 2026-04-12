import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { Job } from 'bull';
import axios from 'axios';
import * as RssParser from 'rss-parser';
import { TopicsService } from '../topics/topics.service';
import { RSS_INGESTION_QUEUE } from './ingestion.module';
import { RssIngestionJobPayload } from './rss-feed.scheduler';

@Processor(RSS_INGESTION_QUEUE)
export class RssFeedProcessor {
  private readonly logger = new Logger(RssFeedProcessor.name);
  private readonly parser = new RssParser();

  constructor(private readonly topicsService: TopicsService) {}

  @Process({ concurrency: 3 })
  async handleIngestion(job: Job<RssIngestionJobPayload>): Promise<void> {
    const { topicId, rssUrl, lastFetchedAt } = job.data;
    this.logger.log(`Processing RSS feed for topic ${topicId}: ${rssUrl}`);

    let xmlData: string;
    try {
      const response = await axios.get<string>(rssUrl, {
        timeout: 10000,
        headers: { 'User-Agent': 'FOMOFree/1.0' },
      });
      xmlData = response.data;
    } catch (err) {
      this.logger.error(
        `Failed to fetch RSS feed for topic ${topicId} (${rssUrl}): ${err.message}`,
      );
      throw err; // marks the job as failed in Bull
    }

    let feed: RssParser.Output<RssParser.Item>;
    try {
      feed = await this.parser.parseString(xmlData);
    } catch (err) {
      this.logger.error(
        `Failed to parse RSS feed for topic ${topicId}: ${err.message}`,
      );
      throw err;
    }

    this.logger.log(
      `Feed "${feed.title}" — ${feed.items.length} item(s) found`,
    );

    const since = lastFetchedAt ? new Date(lastFetchedAt) : null;
    const newItems = feed.items.filter((item) => {
      if (!since) return true;
      const pubDate = item.pubDate ? new Date(item.pubDate) : null;
      return pubDate && pubDate > since;
    });

    this.logger.log(
      `${newItems.length} new item(s) since ${
        since?.toISOString() ?? 'the beginning'
      }`,
    );

    for (const item of newItems) {
      this.logger.log(`  - [${item.pubDate}] ${item.title}`);
    }

    await this.topicsService.updateLastFetchedAt(topicId, new Date());
    this.logger.log(`Updated lastFetchedAt for topic ${topicId}`);
  }
}
