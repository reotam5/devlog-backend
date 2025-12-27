import { CreateUserRequest, GetUserRequest, USER_PACKAGE_NAME, USER_SERVICE_NAME, UserServiceClient } from '@app/common';
import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { type ClientGrpc } from '@nestjs/microservices';

@Injectable()
export class AuthService implements OnModuleInit {
  private userService: UserServiceClient;

  constructor(@Inject(USER_PACKAGE_NAME) private readonly client: ClientGrpc) {}

  onModuleInit() {
    this.userService = this.client.getService<UserServiceClient>(USER_SERVICE_NAME);
  }

  getUser(request: GetUserRequest) {
    return this.userService.getUser(request);
  }

  createUser(request: CreateUserRequest) {
    return this.userService.createUser(request);
  }
}
