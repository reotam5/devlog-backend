import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { Log } from '../../log/entities/log.entity';
import { Post } from '../../post/entities/post.entity';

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

  @OneToMany(() => Log, (log) => log.user, { cascade: true })
  comments: Log[];
}
