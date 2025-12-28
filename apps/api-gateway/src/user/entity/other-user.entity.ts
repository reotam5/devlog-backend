import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class OtherUser {
  @Field(() => String)
  id: string;

  @Field(() => String, { nullable: true })
  username: string;

  @Field(() => String)
  name: string;

  @Field(() => String)
  picture: string;

  @Field(() => String, { nullable: true })
  bio: string;
}
