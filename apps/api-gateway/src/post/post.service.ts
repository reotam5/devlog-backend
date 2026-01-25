import { OnModuleInit } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostInput } from './dto/create-post.input';
import { UpdatePostInput } from './dto/update-post.input';
import { Post } from './entities/post.entity';
import { Tag } from './entities/tag.entity';

@Injectable()
export class PostService implements OnModuleInit {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
    @InjectRepository(Tag)
    private tagsRepository: Repository<Tag>,
  ) { }

  async onModuleInit() {
    const count = await this.tagsRepository.count();
    if (count === 0) {
      const tags = [
        'JavaScript',
        'TypeScript',
        'React',
        'Node.js',
        'GraphQL',
        'NestJS',
        'Python',
        'Go',
        'Rust',
        'General',
      ];
      await this.tagsRepository.save(tags.map((name) => ({ name })));
    }
  }

  async getTags() {
    return this.tagsRepository.find();
  }

  async create(userId: string, createPostInput: CreatePostInput) {
    const post = await this.postsRepository.save({
      title: createPostInput.title,
      emoji: createPostInput.emoji,
      createdAt: new Date(),
      updatedAt: new Date(),
      user: { id: userId },
      tags: createPostInput.tagIds ? createPostInput.tagIds.map((id) => ({ id })) : [],
    });
    return post;
  }

  async findAll() {
    const posts = await this.postsRepository.find({
      order: { createdAt: 'DESC' },
      relations: ['user', 'tags'],
    });
    return { posts };
  }

  async findAllByUser(userId: string) {
    const posts = await this.postsRepository.find({
      where: { user: { id: userId } },
      relations: ['user', 'tags'],
    });
    return { posts };
  }

  async findOne(id: number) {
    const post = await this.postsRepository.findOne({
      where: { id: id },
      relations: ['user', 'tags'],
    });
    return { post };
  }

  async update(updatePostInput: UpdatePostInput) {
    const post = await this.postsRepository.findOneBy({ id: updatePostInput.id });
    if (!post) {
      return { post: undefined };
    }
    await this.postsRepository.save({
      ...post,
      emoji: updatePostInput.emoji ?? post.emoji,
      title: updatePostInput.title ?? post.title,
      updatedAt: new Date(),
      tags: updatePostInput.tagIds ? updatePostInput.tagIds.map((id) => ({ id })) : post.tags,
    });
    return this.findOne(updatePostInput.id);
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
