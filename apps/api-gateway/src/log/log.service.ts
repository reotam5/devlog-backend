import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../user/entity/user.entity';
import { CreateLogInput } from './dto/create-log.input';
import { UpdateLogInput } from './dto/update-log.input';
import { Log } from './entities/log.entity';

@Injectable()
export class LogService {
  constructor(
    @InjectRepository(Log)
    private logsRepository: Repository<Log>,
  ) {}

  async create(userId: string, createLogInput: CreateLogInput) {
    const log = await this.logsRepository.save({
      ...createLogInput,
      createdAt: new Date(),
      updatedAt: new Date(),
      post: { id: createLogInput.postId },
      user: { id: userId },
    });
    return log;
  }

  async findOne(id: number) {
    const log = await this.logsRepository.findOne({
      where: { id: id },
      relations: ['user', 'post', 'likedBy'],
    });
    return { log };
  }

  async findByPost(postId: number, limit?: number, offset?: number) {
    const [logs, totalCount] = await this.logsRepository.findAndCount({
      where: { post: { id: postId } },
      ...(limit ? { take: limit } : {}),
      ...(offset ? { skip: offset } : {}),
      order: { createdAt: 'ASC' },
      relations: ['likedBy'],
    });
    return { logs, totalCount };
  }

  async update(updateLogInput: UpdateLogInput) {
    const log = await this.logsRepository.findOneBy({ id: updateLogInput.logId });
    if (!log) {
      return { log: undefined };
    }

    await this.logsRepository.update(
      {
        id: updateLogInput.logId,
      },
      {
        content: updateLogInput.content ?? log.content,
        updatedAt: new Date(),
      },
    );

    return {
      log: await this.logsRepository.findOneBy({ id: updateLogInput.logId }),
    };
  }

  async remove(logId: number) {
    const log = await this.logsRepository.findOneBy({ id: logId });
    if (!log) {
      return { log: undefined };
    }
    const deletedLog = await this.logsRepository.remove(log);
    return { log: deletedLog };
  }

  async toggleLike(logId: number, userId: string) {
    const log = await this.logsRepository.findOne({
      where: { id: logId },
      relations: ['likedBy'],
    });
    if (!log) {
      return { post: undefined };
    }
    const likedIndex = log.likedBy.findIndex((user) => user.id === userId);
    if (likedIndex >= 0) {
      log.likedBy.splice(likedIndex, 1);
    } else {
      log.likedBy.push({ id: userId } as User);
    }
    await this.logsRepository.save(log);
    return { log };
  }
}
