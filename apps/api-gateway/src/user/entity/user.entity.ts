import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, PrimaryColumn } from 'typeorm';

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

  @Column()
  @Field(() => String)
  createdAt: string;

  @Column()
  @Field(() => String)
  updatedAt: string;
}
