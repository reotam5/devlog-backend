import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Post } from './post.entity';

@ObjectType()
export class PaginatedPosts {
    @Field(() => [Post])
    posts: Post[];

    @Field(() => Int)
    totalCount: number;
}
