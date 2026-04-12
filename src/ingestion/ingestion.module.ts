import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { TopicsModule } from '../topics/topics.module';
import { RssFeedScheduler } from './rss-feed.scheduler';
import { RssFeedProcessor } from './rss-feed.processor';
import { IngestionController } from './ingestion.controller';

export const RSS_INGESTION_QUEUE = 'rss-ingestion';

@Module({
  imports: [
    BullModule.registerQueue({
      name: RSS_INGESTION_QUEUE,
    }),
    TopicsModule,
  ],
  controllers: [IngestionController],
  providers: [RssFeedScheduler, RssFeedProcessor],
  exports: [RssFeedScheduler],
})
export class IngestionModule {}
