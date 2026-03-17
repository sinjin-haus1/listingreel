import { InputType, Field, ID } from '@nestjs/graphql';

@InputType()
export class CreateListingInput {
  @Field()
  address: string;

  @Field({ nullable: true })
  city?: string;

  @Field({ nullable: true })
  state?: string;

  @Field({ nullable: true })
  zipCode?: string;

  @Field({ nullable: true })
  price?: string;

  @Field({ nullable: true })
  bedrooms?: string;

  @Field({ nullable: true })
  bathrooms?: string;

  @Field({ nullable: true })
  sqft?: string;

  @Field(() => [String], { nullable: true })
  images?: string[];

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  listingUrl?: string;

  @Field({ nullable: true })
  userId?: string;
}

@InputType()
export class UpdateListingInput {
  @Field({ nullable: true })
  address?: string;

  @Field({ nullable: true })
  city?: string;

  @Field({ nullable: true })
  state?: string;

  @Field({ nullable: true })
  zipCode?: string;

  @Field({ nullable: true })
  price?: string;

  @Field({ nullable: true })
  bedrooms?: string;

  @Field({ nullable: true })
  bathrooms?: string;

  @Field({ nullable: true })
  sqft?: string;

  @Field(() => [String], { nullable: true })
  images?: string[];

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  listingUrl?: string;

  @Field({ nullable: true })
  aspectRatio?: string;
}
