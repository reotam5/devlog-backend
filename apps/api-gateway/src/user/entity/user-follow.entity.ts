import { Field, ObjectType } from '@nestjs/graphql';
import { Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from './user.entity';

@Entity()
@ObjectType()
export class UserFollow {
    @PrimaryGeneratedColumn()
    @Field(() => Number)
    id: number;

    @ManyToOne(() => User, (user) => user.following)
    @JoinColumn({ name: 'followerId' })
    follower: User;

    @ManyToOne(() => User, (user) => user.followers)
    @JoinColumn({ name: 'followingId' })
    following: User;
}
