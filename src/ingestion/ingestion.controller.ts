import {
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  NotFoundException,
} from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RssFeedScheduler } from './rss-feed.scheduler';
import { RSS_INGESTION_QUEUE } from './ingestion.module';

@Controller('ingestion')
@UseGuards(JwtAuthGuard)
export class IngestionController {
  constructor(
    private readonly scheduler: RssFeedScheduler,
    @InjectQueue(RSS_INGESTION_QUEUE) private readonly rssQueue: Queue,
  ) {}

  @Post('trigger')
  async triggerAll(): Promise<{ queued: number }> {
    const queued = await this.scheduler.triggerAll();
    return { queued };
  }

  @Post('trigger/:topicId')
  async triggerOne(
    @Param('topicId') topicId: string,
  ): Promise<{ queued: boolean }> {
    try {
      await this.scheduler.triggerOne(topicId);
      return { queued: true };
    } catch (err) {
      throw new NotFoundException(err.message);
    }
  }

  @Get('status')
  async getStatus(): Promise<{
    waiting: number;
    active: number;
    completed: number;
    failed: number;
  }> {
    const [waiting, active, completed, failed] = await Promise.all([
      this.rssQueue.getWaitingCount(),
      this.rssQueue.getActiveCount(),
      this.rssQueue.getCompletedCount(),
      this.rssQueue.getFailedCount(),
    ]);
    return { waiting, active, completed, failed };
  }
}
