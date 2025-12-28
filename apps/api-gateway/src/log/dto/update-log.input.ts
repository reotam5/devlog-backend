import { Field, InputType, Int } from '@nestjs/graphql';

@InputType()
export class UpdateLogInput {
  @Field(() => Int)
  logId: number;

  @Field(() => String)
  content: string;
}
