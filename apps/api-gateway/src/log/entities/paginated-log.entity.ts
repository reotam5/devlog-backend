import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Log } from './log.entity';

@ObjectType()
export class PaginatedLog {
  @Field(() => [Log])
  logs: Log[];

  @Field(() => Int)
  totalCount: number;
}
