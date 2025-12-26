import {
  AUTH_PACKAGE_NAME,
  CreateUserRequest,
  DeleteUserRequest,
  GetUserRequest,
  UpdateUserRequest,
  USER_SERVICE_NAME,
  UserServiceClient,
} from '@app/common';
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';

@Injectable()
export class UserService implements OnModuleInit, UserServiceClient {
  private userService: UserServiceClient;

  constructor(@Inject(AUTH_PACKAGE_NAME) private readonly client: ClientGrpc) {}

  onModuleInit() {
    this.userService =
      this.client.getService<UserServiceClient>(USER_SERVICE_NAME);
  }

  createUser(request: CreateUserRequest) {
    return this.userService.createUser(request);
  }

  getUser(request: GetUserRequest) {
    return this.userService.getUser(request);
  }

  updateUser(request: UpdateUserRequest) {
    return this.userService.updateUser(request);
  }

  deleteUser(request: DeleteUserRequest) {
    return this.userService.deleteUser(request);
  }
}
