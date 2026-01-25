import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinTable, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Log } from '../../log/entities/log.entity';
import { User } from '../../user/entity/user.entity';
import { Tag } from './tag.entity';

@Entity()
@ObjectType()
export class Post {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field(() => String)
  title: string;

  @Column()
  @Field(() => String)
  emoji: string;

  @Column()
  @Field(() => Date)
  createdAt: Date;

  @Column()
  @Field(() => Date)
  updatedAt: Date;

  @Column({ default: 0 })
  @Field(() => Int)
  viewCount: number;

  @ManyToOne(() => User, (user) => user.posts, { onDelete: 'CASCADE' })
  user: User;

  @OneToMany(() => Log, (log) => log.post, { cascade: true })
  logs: Log[];

  @ManyToMany(() => Tag, (tag) => tag.posts, { cascade: true })
  @JoinTable()
  @Field(() => [Tag], { nullable: true })
  tags: Tag[];
}
