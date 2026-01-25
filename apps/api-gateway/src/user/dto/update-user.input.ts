import { Field, InputType, PartialType } from '@nestjs/graphql';
import { CreateUserInput, UserSettingsInput } from './create-user.input';

@InputType()
export class UpdateUserInput extends PartialType(CreateUserInput) {
  @Field(() => String, { description: 'Username', nullable: true })
  username: string;

  @Field(() => Number, { description: 'Avatar Position Y (0-100)', nullable: true })
  avatarPosition?: number;

  @Field(() => Number, { description: 'Avatar Position X (0-100)', nullable: true })
  avatarPositionX?: number;

  @Field(() => Number, { description: 'Avatar Scale', nullable: true })
  avatarScale?: number;

  @Field(() => String, { description: 'Banner Image (base64)', nullable: true })
  banner?: string;

  @Field(() => Number, { description: 'Banner Position Y (0-100)', nullable: true })
  bannerPosition?: number;

  @Field(() => Number, { description: 'Banner Position X (0-100)', nullable: true })
  bannerPositionX?: number;

  @Field(() => Number, { description: 'Banner Scale', nullable: true })
  bannerScale?: number;

  @Field(() => UserSettingsInput, { nullable: true })
  settings?: UserSettingsInput;
}
