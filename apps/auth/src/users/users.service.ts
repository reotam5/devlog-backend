import {
  CreateUserRequest,
  DeleteUserRequest,
  GetUserRequest,
  UpdateUserRequest,
  User,
} from '@app/common';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class UsersService implements OnModuleInit {
  private readonly users: User[] = [];
  onModuleInit() {
    for (let i = 1; i <= 5; i++) {
      this.createUser({
        email: randomUUID() + '@example.com',
        name: randomUUID(),
      });
    }
  }

  createUser(request: CreateUserRequest) {
    const user: User = {
      id: (this.users.length + 1).toString(),
      createdAt: Date.now().toString(),
      updatedAt: Date.now().toString(),
      email: request.email,
      name: request.name,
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
