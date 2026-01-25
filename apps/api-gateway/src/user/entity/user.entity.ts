import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { Log } from '../../log/entities/log.entity';
import { Post } from '../../post/entities/post.entity';
import { Comment } from '../../comment/entities/comment.entity';
import { UserFollow } from './user-follow.entity';

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}

registerEnumType(Theme, {
  name: 'Theme',
});

@ObjectType()
export class UserSettings {
  @Field(() => Theme, { nullable: true, defaultValue: Theme.SYSTEM })
  theme: Theme;

  @Field(() => String, { nullable: true, defaultValue: 'en' })
  language: string;
}

@Entity()
@ObjectType()
export class User {
  @PrimaryColumn()
  @Field(() => String)
  id: string;

  @Column({ unique: true, nullable: true })
  @Field(() => String, { nullable: true })
  username: string;

  @Column({ unique: true })
  @Field(() => String)
  email: string;

  @Column()
  @Field(() => String)
  name: string;

  @Column({ type: 'text', nullable: true })
  @Field(() => String, { nullable: true })
  picture: string;

  @Column({ nullable: true, default: 50 })
  @Field(() => Number, { nullable: true })
  avatarPosition: number;

  @Column({ nullable: true, default: 50 })
  @Field(() => Number, { description: 'Avatar Position X (0-100)', nullable: true })
  avatarPositionX?: number;

  @Column({ type: 'float', nullable: true, default: 1.0 })
  @Field(() => Number, { description: 'Avatar Scale', nullable: true })
  avatarScale?: number;

  @Column({ type: 'text', nullable: true })
  @Field(() => String, { nullable: true })
  banner: string;

  @Column({ nullable: true, default: 50 })
  @Field(() => Number, { nullable: true })
  bannerPosition: number;

  @Column({ nullable: true, default: 50 })
  @Field(() => Number, { description: 'Banner Position X (0-100)', nullable: true })
  bannerPositionX?: number;

  @Column({ type: 'float', nullable: true, default: 1.0 })
  @Field(() => Number, { description: 'Banner Scale', nullable: true })
  bannerScale?: number;

  @Column({ nullable: true })
  @Field(() => String, { description: 'Bio', nullable: true })
  bio?: string;

  @Column({ type: 'jsonb', nullable: true, default: {} })
  @Field(() => UserSettings, { nullable: true })
  settings: UserSettings;

  @Column()
  @Field(() => String)
  createdAt: string;

  @Column()
  @Field(() => String)
  updatedAt: string;

  @OneToMany(() => Post, (post) => post.user, { cascade: true })
  posts: Post[];

  @OneToMany(() => Log, (log) => log.user, { cascade: true })
  logs: Log[];

  @OneToMany(() => Comment, (comment) => comment.user, { cascade: true })
  comments: Comment[];

  @OneToMany(() => UserFollow, (userFollow) => userFollow.following)
  followers: UserFollow[];

  @OneToMany(() => UserFollow, (userFollow) => userFollow.follower)
  following: UserFollow[];

}
