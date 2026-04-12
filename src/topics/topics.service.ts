import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Subscription, SubscriptionDocument } from './subscription.schema';
import { Topic, TopicDocument } from './topic.schema';

@Injectable()
export class TopicsService {
  constructor(
    @InjectModel(Topic.name) private topicModel: Model<TopicDocument>,
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<SubscriptionDocument>,
  ) {}

  async findAll(): Promise<Topic[]> {
    return this.topicModel.find().exec();
  }

  async findAllActive(): Promise<TopicDocument[]> {
    return this.topicModel.find({ isActive: true }).exec();
  }

  async findById(topicId: string): Promise<TopicDocument> {
    return this.topicModel.findById(topicId).exec();
  }

  async updateLastFetchedAt(topicId: string, date: Date): Promise<void> {
    await this.topicModel
      .findByIdAndUpdate(topicId, { lastFetchedAt: date })
      .exec();
  }

  async findByUser(userId: string): Promise<Topic[]> {
    const subscriptions = await this.subscriptionModel
      .find({ userId: new Types.ObjectId(userId) })
      .populate('topicId')
      .exec();
    return subscriptions.map((sub) => sub.topicId as unknown as Topic);
  }

  async subscribe(userId: string, topicId: string): Promise<Subscription> {
    const existing = await this.subscriptionModel.findOne({
      userId: new Types.ObjectId(userId),
      topicId: new Types.ObjectId(topicId),
    });
    if (existing) {
      throw new ConflictException('Already subscribed to this topic');
    }
    const subscription = new this.subscriptionModel({
      userId: new Types.ObjectId(userId),
      topicId: new Types.ObjectId(topicId),
    });
    return subscription.save();
  }

  async unsubscribe(userId: string, topicId: string): Promise<void> {
    const result = await this.subscriptionModel.deleteOne({
      userId: new Types.ObjectId(userId),
      topicId: new Types.ObjectId(topicId),
    });
    if (result.deletedCount === 0) {
      throw new NotFoundException('Subscription not found');
    }
  }
}
