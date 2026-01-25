import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class LinkPreview {
    @Field()
    url: string;

    @Field({ nullable: true })
    title?: string;

    @Field({ nullable: true })
    description?: string;

    @Field({ nullable: true })
    image?: string;

    @Field({ nullable: true })
    siteName?: string;
}
