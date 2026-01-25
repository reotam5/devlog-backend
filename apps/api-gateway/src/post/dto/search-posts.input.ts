import { Field, InputType, Int, registerEnumType } from '@nestjs/graphql';

export enum SortBy {
    RELEVANCE = 'RELEVANCE',
    NEWEST = 'NEWEST',
    TRENDING = 'TRENDING',
}

registerEnumType(SortBy, {
    name: 'SortBy',
});

@InputType()
export class SearchPostsInput {
    @Field(() => String, { nullable: true })
    searchText?: string;

    @Field(() => [Int], { nullable: true })
    tagIds?: number[];

    @Field(() => SortBy, { nullable: true, defaultValue: SortBy.NEWEST })
    sortBy?: SortBy;

    @Field(() => Int, { nullable: true, defaultValue: 5 })
    limit?: number;

    @Field(() => Int, { nullable: true, defaultValue: 0 })
    offset?: number;
}
