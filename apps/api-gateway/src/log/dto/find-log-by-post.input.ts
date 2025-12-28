import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class FindLogByPostInput {
  @Field(() => Int)
  postId: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  offset: number;
}
