import { NestFactory } from '@nestjs/core';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AppModule } from '../app.module';
import { TopicDocument } from './topic.schema';
import { Topic } from './topic.schema';
import { topicSeeds } from './topics.seed';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const topicModel = app.get<Model<TopicDocument>>(getModelToken(Topic.name));

  for (const seed of topicSeeds) {
    await topicModel.updateOne(
      { name: seed.name },
      { $setOnInsert: seed },
      { upsert: true },
    );
  }

  console.log(`Seeded ${topicSeeds.length} topics.`);
  await app.close();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
