import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ListingDocument = Listing & Document;

@Schema({ timestamps: true })
export class Listing {
  @Prop({ required: true })
  address: string;

  @Prop()
  city: string;

  @Prop()
  state: string;

  @Prop()
  zipCode: string;

  @Prop()
  price: string;

  @Prop()
  bedrooms: string;

  @Prop()
  bathrooms: string;

  @Prop()
  sqft: string;

  @Prop({ type: [String], default: [] })
  images: string[];

  @Prop()
  description: string;

  @Prop()
  listingUrl: string;

  @Prop({ enum: ['pending', 'processing', 'completed', 'failed'], default: 'pending' })
  status: string;

  @Prop()
  videoUrl: string;

  @Prop()
  thumbnailUrl: string;

  @Prop()
  aspectRatio: string;

  @Prop()
  userId: string;
}

export const ListingSchema = SchemaFactory.createForClass(Listing);
