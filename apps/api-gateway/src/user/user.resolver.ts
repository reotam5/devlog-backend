import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GraphQLError } from 'graphql/error';
import { Auth0Guard, CurrentUser } from '../../lib';
import { UpdateUserInput } from './dto/update-user.input';
import { OtherUser } from './entity/other-user.entity';
import { User } from './entity/user.entity';
import { UserService } from './user.service';

@Resolver(User)
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Query(() => User, { name: 'me' })
  @UseGuards(Auth0Guard)
  me(@CurrentUser() user: User) {
    return user;
  }

  @Query(() => OtherUser, { name: 'user', nullable: true })
  async getUser(@Args('id') id: string) {
    const { user } = await this.userService.getUser(id);
    if (!user) {
      throw new GraphQLError('User not found');
    }
    return user;
  }

  @Mutation(() => User, { name: 'updateUser' })
  @UseGuards(Auth0Guard)
  async updateUser(@Args('request') request: UpdateUserInput) {
    const { user } = await this.userService.updateUser(request);
    if (!user) {
      throw new GraphQLError('User not found');
    }
    return user;
  }

  @Mutation(() => User, { name: 'deleteUser' })
  @UseGuards(Auth0Guard)
  async deleteUser(@CurrentUser() currentUser: User) {
    const { user } = await this.userService.getUser(currentUser.id);
    if (!user) {
      throw new GraphQLError('User not found');
    }
    const { user: deleteduser } = await this.userService.deleteUser(currentUser.id);
    if (!deleteduser) {
      throw new GraphQLError('User not found');
    }
    return user;
  }
}
