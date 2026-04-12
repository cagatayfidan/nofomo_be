import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TopicDocument = Topic & Document;

export enum TopicCategory {
  SOFTWARE = 'software',
  FINANCE = 'finance',
  GENERAL = 'general',
}

@Schema({ timestamps: true })
export class Topic {
  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  rssUrl: string;

  @Prop({ enum: Object.values(TopicCategory) })
  category: TopicCategory;

  @Prop()
  imageUrl: string;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: null })
  lastFetchedAt: Date;

  @Prop({ default: 2 })
  fetchIntervalHours: number;
}

export const TopicSchema = SchemaFactory.createForClass(Topic);
