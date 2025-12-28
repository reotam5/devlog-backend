import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCommentInput } from './dto/create-comment.input';
import { UpdateCommentInput } from './dto/update-comment.input';
import { Comment } from './entities/comment.entity';

@Injectable()
export class CommentService {
  constructor(
    @InjectRepository(Comment)
    private commentsRepository: Repository<Comment>,
  ) {}

  async create(userId: string, createCommentInput: CreateCommentInput) {
    const comment = await this.commentsRepository.save({
      ...createCommentInput,
      createdAt: new Date(),
      updatedAt: new Date(),
      log: { id: createCommentInput.logId },
      user: { id: userId },
    });
    return comment;
  }

  async findOne(id: number) {
    const comment = await this.commentsRepository.findOne({
      where: { id: id },
      relations: ['user', 'log'],
    });
    return { comment };
  }

  async findByLog(logId: number, limit?: number, offset?: number) {
    const [comments, totalCount] = await this.commentsRepository.findAndCount({
      where: { log: { id: logId } },
      ...(limit ? { take: limit } : {}),
      ...(offset ? { skip: offset } : {}),
      order: { createdAt: 'DESC' },
    });
    return { comments, totalCount };
  }

  async countByLog(logId: number): Promise<number> {
    const count = await this.commentsRepository.count({
      where: { log: { id: logId } },
    });
    return count;
  }

  async update(updateCommentInput: UpdateCommentInput) {
    const comment = await this.commentsRepository.findOneBy({ id: updateCommentInput.commentId });
    if (!comment) {
      return { comment: undefined };
    }
    await this.commentsRepository.update(
      {
        id: updateCommentInput.commentId,
      },
      {
        content: updateCommentInput.content ?? comment.content,
        updatedAt: new Date(),
      },
    );

    return {
      comment: await this.commentsRepository.findOneBy({ id: updateCommentInput.commentId }),
    };
  }

  async remove(commentId: number) {
    const comment = await this.commentsRepository.findOneBy({ id: commentId });
    if (!comment) {
      return { comment: undefined };
    }
    const deletedComment = await this.commentsRepository.remove(comment);
    return { comment: deletedComment };
  }
}
