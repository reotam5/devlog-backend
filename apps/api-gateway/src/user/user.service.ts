import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateUserInput } from './dto/update-user.input';
import { User } from './entity/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async getUser(id: string) {
    const user = await this.usersRepository.findOneBy({ id: id });
    return { user };
  }

  async updateUser(request: UpdateUserInput) {
    const user = await this.usersRepository.findOneBy({ id: request.id });
    if (!user) {
      return { user: undefined };
    }
    const updatedUser = Object.assign(user, {
      ...request,
      updatedAt: Date.now().toString(),
    });
    return { user: await this.usersRepository.save(updatedUser) };
  }

  async deleteUser(id: string) {
    const user = await this.usersRepository.findOneBy({ id: id });
    if (!user) {
      return { user: undefined };
    }
    const deletedUser = await this.usersRepository.remove(user);
    return { user: deletedUser };
  }
}
