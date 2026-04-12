import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DigestDocument = Digest & Document;

export class Card {
  title: string;
  body: string;
  sourceUrl: string;
}

@Schema({ timestamps: { createdAt: true, updatedAt: false } })
export class Digest {
  @Prop({ type: Types.ObjectId, ref: 'Topic', required: true })
  topicId: Types.ObjectId;

  @Prop({ required: true })
  title: string;

  @Prop({
    type: [
      {
        title: { type: String },
        body: { type: String },
        sourceUrl: { type: String },
      },
    ],
    default: [],
  })
  cards: Card[];

  @Prop({ default: () => new Date() })
  publishedAt: Date;

  createdAt: Date;
}

export const DigestSchema = SchemaFactory.createForClass(Digest);
