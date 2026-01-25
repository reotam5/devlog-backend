import { OnModuleInit } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePostInput } from './dto/create-post.input';
import { SearchPostsInput } from './dto/search-posts.input';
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
    const defaultTags = [
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'GraphQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg' },
      { name: 'NestJS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'Go', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg' },
      { name: 'Rust', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg' },
      { name: 'General', icon: '🌐' },
    ];

    for (const tag of defaultTags) {
      const existingTag = await this.tagsRepository.findOneBy({ name: tag.name });
      if (existingTag) {
        if (existingTag.icon !== tag.icon) {
          existingTag.icon = tag.icon;
          await this.tagsRepository.save(existingTag);
        }
      } else {
        await this.tagsRepository.save(tag);
      }
    }
  }

  async getTags() {
    return this.tagsRepository.find();
  }

  async findAllTags() {
    return this.tagsRepository.find();
  }

  async findPopularTags(limit: number = 3) {
    const tags = await this.tagsRepository
      .createQueryBuilder('tag')
      .leftJoin('tag.posts', 'post')
      .addSelect('COUNT(post.id)', 'post_count')
      .groupBy('tag.id')
      .orderBy('post_count', 'DESC')
      .limit(limit)
      .getMany();

    return tags;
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

  async searchPosts(searchPostsInput: SearchPostsInput) {
    const queryBuilder = this.postsRepository
      .createQueryBuilder('post')
      .leftJoinAndSelect('post.user', 'user')
      .leftJoinAndSelect('post.tags', 'tags')
      .leftJoin('post.logs', 'logs')
      .leftJoin('logs.likedBy', 'likedBy')
      .leftJoin('logs.comments', 'comments');

    // Text search in post title or log content
    if (searchPostsInput.searchText && searchPostsInput.searchText.trim()) {
      const searchPattern = `%${searchPostsInput.searchText.trim()}%`;
      queryBuilder.andWhere(
        '(LOWER(post.title) LIKE LOWER(:searchText) OR LOWER(logs.content) LIKE LOWER(:searchText))',
        { searchText: searchPattern },
      );
    }

    // Filter by tags
    if (searchPostsInput.tagIds && searchPostsInput.tagIds.length > 0) {
      queryBuilder.andWhere('tags.id IN (:...tagIds)', {
        tagIds: searchPostsInput.tagIds,
      });
    }

    // Apply sorting based on sortBy parameter
    const sortBy = searchPostsInput.sortBy || 'NEWEST';

    if (sortBy === 'RELEVANCE' && searchPostsInput.searchText) {
      // Relevance: prioritize title matches over content matches
      queryBuilder.addSelect(
        `CASE 
          WHEN LOWER(post.title) LIKE LOWER(:exactMatch) THEN 3
          WHEN LOWER(post.title) LIKE LOWER(:searchText) THEN 2
          WHEN LOWER(logs.content) LIKE LOWER(:searchText) THEN 1
          ELSE 0
        END`,
        'relevance_score'
      );
      queryBuilder.setParameter('exactMatch', searchPostsInput.searchText.trim().toLowerCase());
      queryBuilder.orderBy('relevance_score', 'DESC');
      queryBuilder.addOrderBy('post.createdAt', 'DESC');
    } else if (sortBy === 'TRENDING') {
      // Trending: based on views (3x), likes (2x), and comments (1x)
      queryBuilder
        .addSelect('COUNT(DISTINCT likedBy.id)', 'like_count')
        .addSelect('COUNT(DISTINCT comments.id)', 'comment_count')
        .addSelect(
          '(post.viewCount * 3) + (COUNT(DISTINCT likedBy.id) * 2) + COUNT(DISTINCT comments.id)',
          'trending_score'
        )
        .groupBy('post.id')
        .addGroupBy('user.id')
        .addGroupBy('tags.id')
        .orderBy('trending_score', 'DESC')
        .addOrderBy('post.createdAt', 'DESC');
    } else {
      // NEWEST (default)
      queryBuilder.orderBy('post.createdAt', 'DESC');
    }

    // Get total count before pagination
    const totalCount = await queryBuilder.getCount();

    // Apply pagination
    const limit = Math.min(searchPostsInput.limit || 5, 100); // Max 100 per page
    const offset = searchPostsInput.offset || 0;
    queryBuilder.take(limit).skip(offset);

    // Get distinct posts to avoid duplicates when matching multiple logs
    const posts = await queryBuilder.distinct(true).getMany();
    return { posts, totalCount };
  }

  async findAllByUser(userId: string, limit: number = 5, offset: number = 0) {
    const [posts, totalCount] = await this.postsRepository.findAndCount({
      where: { user: { id: userId } },
      order: { createdAt: 'DESC' },
      relations: ['user', 'tags'],
      take: limit,
      skip: offset,
    });
    return { posts, totalCount };
  }

  async findFollowingPosts(userId: string, limit: number = 5, offset: number = 0) {
    const [posts, totalCount] = await this.postsRepository.createQueryBuilder('post')
      .leftJoinAndSelect('post.user', 'user')
      .leftJoinAndSelect('post.tags', 'tags')
      .innerJoin('user.followers', 'follow', 'follow.followerId = :userId', { userId })
      .orderBy('post.createdAt', 'DESC')
      .take(limit)
      .skip(offset)
      .getManyAndCount();

    return { posts, totalCount };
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

  async incrementViewCount(id: number) {
    await this.postsRepository.increment({ id }, 'viewCount', 1);
    return this.findOne(id);
  }
}
