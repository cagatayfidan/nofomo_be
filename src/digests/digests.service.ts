import { Injectable, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  Subscription,
  SubscriptionDocument,
} from '../topics/subscription.schema';
import { Digest, DigestDocument } from './digest.schema';
import { Progress, ProgressDocument } from './progress.schema';

@Injectable()
export class DigestsService {
  constructor(
    @InjectModel(Digest.name) private digestModel: Model<DigestDocument>,
    @InjectModel(Progress.name) private progressModel: Model<ProgressDocument>,
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<SubscriptionDocument>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async findForUser(userId: string): Promise<Digest[]> {
    const subscriptions = await this.subscriptionModel
      .find({ userId: new Types.ObjectId(userId) })
      .exec();

    const topicIds = subscriptions.map((sub) => sub.topicId);

    const completedProgresses = await this.progressModel
      .find({
        userId: new Types.ObjectId(userId),
        completedAt: { $ne: null },
      })
      .exec();

    const completedDigestIds = completedProgresses.map((p) => p.digestId);

    return this.digestModel
      .find({
        topicId: { $in: topicIds },
        _id: { $nin: completedDigestIds },
      })
      .sort({ publishedAt: -1 })
      .exec();
  }

  async findOne(digestId: string): Promise<Digest> {
    const digest = await this.digestModel
      .findById(new Types.ObjectId(digestId))
      .exec();

    if (!digest) {
      throw new NotFoundException('Digest not found');
    }

    return digest;
  }

  async updateProgress(
    userId: string,
    digestId: string,
    cardIndex: number,
  ): Promise<Progress> {
    return this.progressModel
      .findOneAndUpdate(
        {
          userId: new Types.ObjectId(userId),
          digestId: new Types.ObjectId(digestId),
        },
        { $set: { currentCardIndex: cardIndex } },
        { upsert: true, new: true },
      )
      .exec();
  }

  async completeDigest(userId: string, digestId: string): Promise<Progress> {
    const progress = await this.progressModel
      .findOneAndUpdate(
        {
          userId: new Types.ObjectId(userId),
          digestId: new Types.ObjectId(digestId),
        },
        { $set: { completedAt: new Date() } },
        { new: true },
      )
      .exec();

    if (!progress) {
      throw new NotFoundException('Progress not found for this digest');
    }

    const digest = await this.digestModel
      .findById(new Types.ObjectId(digestId))
      .exec();

    this.eventEmitter.emit('digest.completed', {
      userId,
      digestId,
      topicId: digest?.topicId?.toString(),
    });

    return progress;
  }
}
