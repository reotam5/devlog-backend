import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Comment } from '../../comment/entities/comment.entity';
import { Post } from '../../post/entities/post.entity';
import { User } from '../../user/entity/user.entity';

@Entity()
@ObjectType()
export class Log {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field(() => String)
  content: string;

  @Column()
  @Field(() => Date)
  createdAt: Date;

  @Column()
  @Field(() => Date)
  updatedAt: Date;

  @Field(() => Int)
  commentCount?: number;

  @ManyToOne(() => User, (user) => user.logs, { onDelete: 'CASCADE' })
  user: User;

  @ManyToOne(() => Post, (post) => post.logs)
  post: Post;

  @OneToMany(() => Comment, (comment) => comment.log, { cascade: true })
  comments: Comment[];

  @ManyToMany(() => User)
  @JoinTable()
  likedBy: User[];
}
