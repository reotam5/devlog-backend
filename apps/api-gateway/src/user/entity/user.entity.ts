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

  @Column()
  @Field(() => String)
  picture: string;

  @Column({ nullable: true })
  @Field(() => String, { nullable: true })
  bio: string;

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
