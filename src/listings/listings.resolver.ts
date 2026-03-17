import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ListingsService } from './listings.service';
import { Listing } from './listing.schema';
import { CreateListingInput, UpdateListingInput } from './listing.input';

@Resolver(() => Listing)
export class ListingsResolver {
  constructor(private readonly listingsService: ListingsService) {}

  @Query(() => [Listing])
  async listings(
    @Args('userId', { nullable: true }) userId?: string,
  ): Promise<Listing[]> {
    return this.listingsService.findAll(userId);
  }

  @Query(() => Listing, { nullable: true })
  async listing(@Args('id', { type: () => ID }) id: string): Promise<Listing | null> {
    return this.listingsService.findOne(id);
  }

  @Mutation(() => Listing)
  async createListing(
    @Args('input') input: CreateListingInput,
  ): Promise<Listing> {
    return this.listingsService.create(input);
  }

  @Mutation(() => Listing, { nullable: true })
  async updateListing(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: UpdateListingInput,
  ): Promise<Listing | null> {
    return this.listingsService.update(id, input);
  }

  @Mutation(() => Boolean)
  async deleteListing(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.listingsService.delete(id);
  }

  @Mutation(() => Listing, { nullable: true })
  async generateListingVideo(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<Listing | null> {
    return this.listingsService.generateVideo(id);
  }
}
