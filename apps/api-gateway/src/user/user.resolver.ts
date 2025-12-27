import { Auth0Guard, type CreateUserRequest, type DeleteUserRequest, type GetUserRequest, type UpdateUserRequest, type UserServiceClient } from '@app/common';
import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserService } from './user.service';

@Resolver('User')
export class UserResolver implements UserServiceClient {
  constructor(private readonly userService: UserService) {}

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
