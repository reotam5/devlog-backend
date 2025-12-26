import {
  CreateUserRequest,
  DeleteUserRequest,
  GetUserRequest,
  UpdateUserRequest,
  UserResponse,
  UserServiceController,
  UserServiceControllerMethods,
} from '@app/common';
import { Controller } from '@nestjs/common';
import { Observable } from 'rxjs';
import { UsersService } from './users.service';

@Controller()
@UserServiceControllerMethods()
export class UsersController implements UserServiceController {
  constructor(private readonly usersService: UsersService) {}

  createUser(
    request: CreateUserRequest,
  ): Promise<UserResponse> | Observable<UserResponse> | UserResponse {
    return this.usersService.createUser(request);
  }
  getUser(
    request: GetUserRequest,
  ): Promise<UserResponse> | Observable<UserResponse> | UserResponse {
    return this.usersService.getUser(request);
  }
  updateUser(
    request: UpdateUserRequest,
  ): Promise<UserResponse> | Observable<UserResponse> | UserResponse {
    return this.usersService.updateUser(request);
  }
  deleteUser(
    request: DeleteUserRequest,
  ): Promise<UserResponse> | Observable<UserResponse> | UserResponse {
    return this.usersService.deleteUser(request);
  }
}
