import type { CreateUserRequest, DeleteUserRequest, GetUserRequest, UpdateUserRequest, User, UserServiceClient } from '@app/common';
import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Auth0Guard, CurrentUser } from '../lib';
import { UserService } from './user.service';

@Resolver('User')
export class UserResolver implements UserServiceClient {
  constructor(private readonly userService: UserService) {}

  @Query('me')
  @UseGuards(Auth0Guard)
  me(@CurrentUser() user: User) {
    console.log(user);
    return { user: user };
  }

  @Mutation('createUser')
  createUser(@Args('request') request: CreateUserRequest) {
    return this.userService.createUser(request);
  }

  @Query('user')
  @UseGuards(Auth0Guard)
  getUser(@Args('request') request: GetUserRequest) {
    return this.userService.getUser(request);
  }

  @Mutation('updateUser')
  updateUser(@Args('request') request: UpdateUserRequest) {
    return this.userService.updateUser(request);
  }

  @Mutation()
  deleteUser(@Args('request') request: DeleteUserRequest) {
    return this.userService.deleteUser(request);
  }
}
