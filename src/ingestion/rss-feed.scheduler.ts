import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { TopicsService } from '../topics/topics.service';
import { RSS_INGESTION_QUEUE } from './ingestion.module';

export interface RssIngestionJobPayload {
  topicId: string;
  rssUrl: string;
  lastFetchedAt: Date | null;
}

@Injectable()
export class RssFeedScheduler {
  private readonly logger = new Logger(RssFeedScheduler.name);

  constructor(
    @InjectQueue(RSS_INGESTION_QUEUE) private readonly rssQueue: Queue,
    private readonly topicsService: TopicsService,
  ) {}

  async triggerAll(): Promise<number> {
    const topics = await this.topicsService.findAllActive();

    for (const topic of topics) {
      const payload: RssIngestionJobPayload = {
        topicId: topic._id.toString(),
        rssUrl: topic.rssUrl,
        lastFetchedAt: topic.lastFetchedAt ?? null,
      };
      await this.rssQueue.add(payload);
    }

    this.logger.log(`Queued ${topics.length} RSS feed(s) for ingestion`);
    return topics.length;
  }

  async triggerOne(topicId: string): Promise<void> {
    const topic = await this.topicsService.findById(topicId);
    if (!topic) {
      throw new Error(`Topic ${topicId} not found`);
    }

    const payload: RssIngestionJobPayload = {
      topicId: topic._id.toString(),
      rssUrl: topic.rssUrl,
      lastFetchedAt: topic.lastFetchedAt ?? null,
    };
    await this.rssQueue.add(payload);
    this.logger.log(`Queued topic ${topicId} (${topic.name}) for ingestion`);
  }
}
