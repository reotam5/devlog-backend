import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class CreateLogInput {
  @Field(() => String)
  content: string;

  @Field(() => Int)
  postId: number;
}
