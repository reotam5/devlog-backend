import { CreateUserRequest, DeleteUserRequest, GetUserRequest, UpdateUserRequest, User, UserServiceController } from '@app/common';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService implements UserServiceController {
  private readonly users: User[] = [];

  createUser(request: CreateUserRequest) {
    const user: User = {
      createdAt: Date.now().toString(),
      updatedAt: Date.now().toString(),
      username: '',
      ...request,
    };
    this.users.push(user);
    return { user };
  }

  getUser(request: GetUserRequest) {
    const user = this.users.find((u) => u.id === request.id);
    return { user };
  }

  updateUser(request: UpdateUserRequest) {
    const userIndex = this.users.findIndex((u) => u.id === request.id);
    if (userIndex === -1) {
      return { user: undefined };
    }
    const updatedUser: User = {
      ...this.users[userIndex],
      email: request.email,
      name: request.name,
      updatedAt: Date.now().toString(),
    };
    this.users[userIndex] = updatedUser;
    return { user: updatedUser };
  }

  deleteUser(request: DeleteUserRequest) {
    const userIndex = this.users.findIndex((u) => u.id === request.id);
    if (userIndex === -1) {
      return { user: undefined };
    }
    const deletedUser = this.users.splice(userIndex, 1)[0];
    return { user: deletedUser };
  }
}
