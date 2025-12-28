import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { CreateLogInput } from './create-log.input';

@InputType()
export class UpdateLogInput extends PartialType(CreateLogInput) {
  @Field(() => Int)
  logId: number;
}
