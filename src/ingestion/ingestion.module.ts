import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TopicsModule } from '../topics/topics.module';
import { RssFeedScheduler } from './rss-feed.scheduler';
import { RssFeedProcessor } from './rss-feed.processor';
import { IngestionController } from './ingestion.controller';

export const RSS_INGESTION_QUEUE = 'rss-ingestion';

@Module({
  imports: [
    BullModule.registerQueueAsync({
      name: RSS_INGESTION_QUEUE,
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        name: config.get('RSS_INGESTION_QUEUE_NAME', RSS_INGESTION_QUEUE),
      }),
      inject: [ConfigService],
    }),
    TopicsModule,
  ],
  controllers: [IngestionController],
  providers: [RssFeedScheduler, RssFeedProcessor],
  exports: [RssFeedScheduler],
})
export class IngestionModule {}
