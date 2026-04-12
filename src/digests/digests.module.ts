import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TopicsModule } from '../topics/topics.module';
import { DigestsController } from './digests.controller';
import { DigestsService } from './digests.service';
import { Digest, DigestSchema } from './digest.schema';
import { Progress, ProgressSchema } from './progress.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Digest.name, schema: DigestSchema },
      { name: Progress.name, schema: ProgressSchema },
    ]),
    TopicsModule,
  ],
  controllers: [DigestsController],
  providers: [DigestsService],
  exports: [DigestsService, MongooseModule],
})
export class DigestsModule {}
