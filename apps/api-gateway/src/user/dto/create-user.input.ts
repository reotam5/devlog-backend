import { Field, InputType, PartialType } from '@nestjs/graphql';
import { Theme } from '../entity/user.entity';

@InputType()
export class UserSettingsInput {
  @Field(() => Theme, { nullable: true })
  theme?: Theme;

  @Field(() => String, { nullable: true })
  language?: string;
}

@InputType()
export class CreateUserInput {
  @Field(() => String, { description: 'User ID' })
  id: string;

  @Field(() => String, { description: 'Email Address' })
  email: string;

  @Field(() => String, { description: 'User Name' })
  name: string;

  @Field(() => String, { description: 'Profile Picture URL', nullable: true })
  picture: string;

  @Field(() => String, { description: 'Bio', nullable: true })
  bio?: string;

  @Field(() => Number, { description: 'Banner Scale', nullable: true })
  bannerScale?: number;

  @Field(() => UserSettingsInput, { nullable: true })
  settings?: UserSettingsInput;
}
