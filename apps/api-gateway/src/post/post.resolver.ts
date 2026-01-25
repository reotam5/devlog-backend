import { UseGuards } from '@nestjs/common';
import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { Auth0Guard, CurrentUser, OptionalAuthGuard } from '../../lib';
import { GraphQLError } from 'graphql/error';
import { CommentService } from '../comment/comment.service';
import { LogService } from '../log/log.service';
import { OtherUser } from '../user/entity/other-user.entity';
import { User } from '../user/entity/user.entity';
import { UserService } from '../user/user.service';
import { CreatePostInput } from './dto/create-post.input';
import { SearchPostsInput } from './dto/search-posts.input';
import { UpdatePostInput } from './dto/update-post.input';
import { PaginatedPosts } from './entities/paginated-posts.entity';
import { Post } from './entities/post.entity';
import { Tag } from './entities/tag.entity';
import { PostService } from './post.service';

@Resolver(() => Post)
export class PostResolver {
  constructor(
    private readonly postService: PostService,
    private readonly userService: UserService,
    private readonly commentService: CommentService,
    private readonly logService: LogService,
  ) { }

  @ResolveField(() => OtherUser, { nullable: true })
  async user(@Parent() post: Post): Promise<User | null> {
    const { post: fetchedPost } = await this.postService.findOne(post.id);
    if (!fetchedPost) {
      return null;
    }
    const { user } = await this.userService.getUser(fetchedPost.user.id);
    if (!user) {
      return null;
    }
    return user;
  }

  @ResolveField(() => Int)
  async likeCount(@Parent() post: Post): Promise<number> {
    const { logs } = await this.logService.findByPost(post.id);
    return logs.reduce((acc, log) => acc + log.likedBy.length, 0);
  }

  @ResolveField(() => Int)
  async logAndCommentCount(@Parent() post: Post): Promise<number> {
    const { logs } = await this.logService.findByPost(post.id);
    const counts = await Promise.all(
      logs.map(async (log) => {
        return await this.commentService.countByLog(log.id);
      }),
    );
    return counts.reduce((a, b) => a + b, 0) + logs.length;
  }

  @Mutation(() => Post)
  @UseGuards(Auth0Guard)
  async createPost(@CurrentUser() user: User, @Args('createPostInput') createPostInput: CreatePostInput) {
    const post = await this.postService.create(user.id, createPostInput);
    return post;
  }

  @Query(() => [Post], { name: 'posts' })
  @UseGuards(OptionalAuthGuard)
  async findAll() {
    const { posts } = await this.postService.findAll();
    return posts;
  }

  @Query(() => PaginatedPosts, { name: 'postByUser' })
  @UseGuards(OptionalAuthGuard)
  async findPostsByUser(
    @Args('userId') userId: string,
    @Args('limit', { type: () => Int, nullable: true, defaultValue: 5 }) limit: number,
    @Args('offset', { type: () => Int, nullable: true, defaultValue: 0 }) offset: number,
  ) {
    return this.postService.findAllByUser(userId, limit, offset);
  }

  @Query(() => PaginatedPosts, { name: 'followingPosts' })
  @UseGuards(Auth0Guard)
  async followingPosts(
    @CurrentUser() user: User,
    @Args('limit', { type: () => Int, nullable: true, defaultValue: 5 }) limit: number,
    @Args('offset', { type: () => Int, nullable: true, defaultValue: 0 }) offset: number,
  ) {
    return this.postService.findFollowingPosts(user.id, limit, offset);
  }

  @Query(() => PaginatedPosts, { name: 'searchPosts' })
  @UseGuards(OptionalAuthGuard)
  async searchPosts(@Args('searchPostsInput') searchPostsInput: SearchPostsInput) {
    return this.postService.searchPosts(searchPostsInput);
  }

  @Query(() => Post, { name: 'post' })
  @UseGuards(OptionalAuthGuard)
  async findOne(@Args('id', { type: () => Int }) id: number) {
    const { post } = await this.postService.findOne(id);
    if (!post) {
      throw new GraphQLError('Post not found');
    }
    return post;
  }

  @Query(() => [Tag], { name: 'tags' })
  async tags() {
    return this.postService.findAllTags();
  }

  @Query(() => [Tag], { name: 'popularTags' })
  async popularTags(@Args('limit', { type: () => Int, nullable: true, defaultValue: 3 }) limit: number) {
    return this.postService.findPopularTags(limit);
  }

  @Mutation(() => Post)
  async incrementPostViewCount(@Args('id', { type: () => Int }) id: number) {
    const { post } = await this.postService.incrementViewCount(id);
    return post;
  }

  @Mutation(() => Post)
  @UseGuards(Auth0Guard)
  async updatePost(@CurrentUser() user: User, @Args('updatePostInput') updatePostInput: UpdatePostInput) {
    const { post } = await this.postService.findOne(updatePostInput.id);
    if (!post) {
      throw new GraphQLError('Post not found');
    }
    if (post.user.id !== user.id) {
      throw new GraphQLError('You are not authorized to update this post');
    }
    const { post: newPost } = await this.postService.update(updatePostInput);
    return newPost;
  }

  @Mutation(() => Post)
  @UseGuards(Auth0Guard)
  async removePost(@CurrentUser() user: User, @Args('id', { type: () => Int }) id: number) {
    const { post } = await this.postService.findOne(id);
    if (!post) {
      throw new GraphQLError('Post not found');
    }
    if (post.user.id !== user.id) {
      throw new GraphQLError('You are not authorized to update this post');
    }
    await this.postService.remove(id);
    return post;
  }
}
