import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserInput } from '../user/dto/create-user.input';
import { User } from '../user/entity/user.entity';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) { }

  getUser(id: string) {
    return this.usersRepository.findOneBy({ id });
  }

  createUser(request: CreateUserInput) {
    return this.usersRepository.save({
      id: request.id,
      email: request.email,
      name: request.name,
      picture: request.picture || '',
      createdAt: Date.now().toString(),
      updatedAt: Date.now().toString(),
    });
  }
}
