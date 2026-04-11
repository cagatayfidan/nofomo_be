import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SubscriptionDocument = Subscription & Document;

@Schema()
export class Subscription {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Topic', required: true })
  topicId: Types.ObjectId;

  @Prop({ default: () => new Date() })
  subscribedAt: Date;

  @Prop({ default: false })
  isCompleted: boolean;

  @Prop()
  lastReadAt: Date;
}

export const SubscriptionSchema = SchemaFactory.createForClass(Subscription);
