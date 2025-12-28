import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class UpdateCommentInput {
  @Field(() => Int)
  commentId: number;

  @Field(() => String)
  content: string;
}
