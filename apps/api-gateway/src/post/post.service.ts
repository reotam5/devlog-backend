import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostInput } from './dto/create-post.input';
import { UpdatePostInput } from './dto/update-post.input';
import { Post } from './entities/post.entity';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async create(userId: string, createPostInput: CreatePostInput) {
    const post = await this.postsRepository.save({
      title: createPostInput.title,
      emoji: createPostInput.emoji,
      createdAt: new Date(),
      updatedAt: new Date(),
      user: { id: userId },
    });
    return post;
  }

  async findAll() {
    const posts = await this.postsRepository.find({
      order: { createdAt: 'DESC' },
    });
    return { posts };
  }

  async findAllByUser(userId: string) {
    const posts = await this.postsRepository.find({
      where: { user: { id: userId } },
    });
    return { posts };
  }

  async findOne(id: number) {
    const post = await this.postsRepository.findOne({
      where: { id: id },
      relations: ['user'],
    });
    return { post };
  }

  async update(updatePostInput: UpdatePostInput) {
    const post = await this.postsRepository.findOneBy({ id: updatePostInput.id });
    if (!post) {
      return { post: undefined };
    }
    await this.postsRepository.update(
      {
        id: updatePostInput.id,
      },
      {
        emoji: updatePostInput.emoji ?? post.emoji,
        title: updatePostInput.title ?? post.title,
        updatedAt: new Date(),
      },
    );
    return { post: await this.postsRepository.findOneBy({ id: updatePostInput.id }) };
  }

  async remove(id: number) {
    const post = await this.postsRepository.findOneBy({ id: id });
    if (!post) {
      return { post: undefined };
    }
    const deletedPost = await this.postsRepository.remove(post);
    return { post: deletedPost };
  }
}
