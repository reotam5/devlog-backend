import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UpdateUserInput {
  @Field(() => String, { description: 'User ID' })
  id: string;

  @Field(() => String, { description: 'Username' })
  username: string;

  @Field(() => String, { description: 'Email Address' })
  email: string;

  @Field(() => String, { description: 'User Name' })
  name: string;

  @Field(() => String, { description: 'Profile Picture URL', nullable: true })
  picture: string;
}
