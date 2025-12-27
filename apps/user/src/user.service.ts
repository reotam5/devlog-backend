import { CreateUserRequest, DeleteUserRequest, GetUserRequest, UpdateUserRequest, UserServiceController } from '@app/common';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User as UserEntity } from './entity/user.entity';

@Injectable()
export class UserService implements UserServiceController {
  constructor(
    @InjectRepository(UserEntity)
    private usersRepository: Repository<UserEntity>,
  ) {}

  async createUser(request: CreateUserRequest) {
    const user = await this.usersRepository.save({
      id: request.id,
      email: request.email,
      name: request.name,
      picture: request.picture || '',
      createdAt: Date.now().toString(),
      updatedAt: Date.now().toString(),
      username: '',
    });
    return { user };
  }

  async getUser(request: GetUserRequest) {
    const user = await this.usersRepository.findOneBy({ id: request.id });
    if (!user) {
      return { user: undefined };
    }
    return { user };
  }

  async updateUser(request: UpdateUserRequest) {
    const user = await this.usersRepository.findOneBy({ id: request.id });
    if (!user) {
      return { user: undefined };
    }
    user.email = request.email || user.email;
    user.name = request.name || user.name;
    user.picture = request.picture || user.picture;
    user.updatedAt = Date.now().toString();
    const updatedUser = await this.usersRepository.save(user);
    return { user: updatedUser };
  }

  async deleteUser(request: DeleteUserRequest) {
    const user = await this.usersRepository.findOneBy({ id: request.id });
    if (!user) {
      return { user: undefined };
    }
    await this.usersRepository.remove(user);
    return { user };
  }
}
