import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Comment } from './comment.entity';

@ObjectType()
export class PaginatedComment {
  @Field(() => [Comment])
  comments: Comment[];

  @Field(() => Int)
  totalCount: number;
}
