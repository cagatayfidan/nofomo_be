import { NestFactory } from '@nestjs/core';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AppModule } from '../app.module';
import { Topic, TopicDocument } from '../topics/topic.schema';
import { Digest, DigestDocument } from './digest.schema';
import { digestSeeds } from './digest.seed';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const topicModel = app.get<Model<TopicDocument>>(getModelToken(Topic.name));
  const digestModel = app.get<Model<DigestDocument>>(
    getModelToken(Digest.name),
  );

  for (const seed of digestSeeds) {
    const topic = await topicModel.findOne({ name: seed.topicName }).exec();

    if (!topic) {
      console.warn(
        `Topic "${seed.topicName}" not found — run seed:topics first.`,
      );
      continue;
    }

    await digestModel.updateOne(
      { title: seed.title },
      {
        $setOnInsert: {
          topicId: topic._id,
          title: seed.title,
          cards: seed.cards,
          publishedAt: seed.publishedAt,
        },
      },
      { upsert: true },
    );
  }

  console.log(`Seeded ${digestSeeds.length} digests.`);
  await app.close();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
