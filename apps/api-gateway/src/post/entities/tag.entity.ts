import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Post } from './post.entity';

@Entity()
@ObjectType()
export class Tag {
    @PrimaryGeneratedColumn()
    @Field(() => Int)
    id: number;

    @Column({ unique: true })
    @Field(() => String)
    name: string;

    @Column({ nullable: true })
    @Field(() => String, { nullable: true })
    icon?: string;

    @ManyToMany(() => Post, (post) => post.tags)
    posts: Post[];
}
