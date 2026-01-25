import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class OtherUser {
  @Field(() => String)
  id: string;

  @Field(() => String, { nullable: true })
  username: string;

  @Field(() => String)
  name: string;

  @Field(() => String, { nullable: true })
  picture: string;

  @Field(() => String, { nullable: true })
  bio: string;

  @Field(() => String, { nullable: true })
  banner: string;

  @Field(() => Number, { nullable: true })
  bannerPosition: number;

  @Field(() => Number, { nullable: true })
  bannerPositionX: number;

  @Field(() => Number, { nullable: true })
  bannerScale: number;

  @Field(() => Number, { nullable: true })
  avatarPosition: number;

  @Field(() => Number, { nullable: true })
  avatarPositionX: number;

  @Field(() => Number, { nullable: true })
  avatarScale: number;

  @Field(() => Number)
  followerCount: number;

  @Field(() => Number)
  followingCount: number;

  @Field(() => Boolean)
  isFollowing: boolean;
}
