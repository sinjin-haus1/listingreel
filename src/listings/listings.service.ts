import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Listing, ListingDocument } from './listing.schema';
import { CreateListingInput } from './listing.input';

@Injectable()
export class ListingsService {
  constructor(
    @InjectModel(Listing.name) private listingModel: Model<ListingDocument>,
  ) {}

  async create(input: CreateListingInput): Promise<Listing> {
    const listing = new this.listingModel({
      ...input,
      status: 'pending',
    });
    return listing.save();
  }

  async findAll(userId?: string): Promise<Listing[]> {
    const query = userId ? { userId } : {};
    return this.listingModel.find(query).sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Listing | null> {
    return this.listingModel.findById(id).exec();
  }

  async update(id: string, updates: Partial<Listing>): Promise<Listing | null> {
    return this.listingModel
      .findByIdAndUpdate(id, { $set: updates }, { new: true })
      .exec();
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.listingModel.findByIdAndDelete(id).exec();
    return !!result;
  }

  // Mock AI video generation
  async generateVideo(id: string): Promise<Listing | null> {
    const listing = await this.listingModel.findById(id).exec();
    if (!listing) return null;

    // Update status to processing
    listing.status = 'processing';
    await listing.save();

    // Simulate video generation (in real app, call AI video API)
    // For now, return mock URLs
    listing.status = 'completed';
    listing.videoUrl = `https://example.com/videos/${id}.mp4`;
    listing.thumbnailUrl = listing.images[0] || 'https://via.placeholder.com/640x360';
    listing.aspectRatio = '9:16'; // Vertical for TikTok/Reels/Shorts
    
    return listing.save();
  }
}
