import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProgressDocument = Progress & Document;

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Progress {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Digest', required: true })
  digestId: Types.ObjectId;

  @Prop({ default: 0 })
  currentCardIndex: number;

  @Prop({ default: null })
  completedAt: Date;

  createdAt: Date;
}

export const ProgressSchema = SchemaFactory.createForClass(Progress);

ProgressSchema.index({ userId: 1, digestId: 1 }, { unique: true });
