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
import { UserService } from './user.service';

@Controller()
@UserServiceControllerMethods()
export class UserController implements UserServiceController {
  constructor(private readonly usersService: UserService) {}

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
