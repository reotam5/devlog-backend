import { UseGuards } from '@nestjs/common';
import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { Auth0Guard, CurrentUser, OptionalAuthGuard } from 'apps/api-gateway/lib';
import { GraphQLError } from 'graphql/error';
import { CommentService } from '../comment/comment.service';
import { OtherUser } from '../user/entity/other-user.entity';
import { User } from '../user/entity/user.entity';
import { UserService } from '../user/user.service';
import { CreateLogInput } from './dto/create-log.input';
import { FindLogByPostInput } from './dto/find-log-by-post.input';
import { UpdateLogInput } from './dto/update-log.input';
import { Log } from './entities/log.entity';
import { PaginatedLog } from './entities/paginated-log.entity';
import { LogService } from './log.service';

@Resolver(() => Log)
export class LogResolver {
  constructor(
    private readonly logService: LogService,
    private readonly commentService: CommentService,
    private readonly userService: UserService,
  ) {}

  @ResolveField(() => OtherUser, { nullable: true })
  async user(@Parent() log: Log): Promise<User | null> {
    const { log: fetchedLog } = await this.logService.findOne(log.id);
    if (!fetchedLog) {
      return null;
    }
    const { user } = await this.userService.getUser(fetchedLog.user.id);
    if (!user) {
      return null;
    }
    return user;
  }

  @ResolveField(() => Int)
  async commentCount(@Parent() log: Log): Promise<number> {
    return this.commentService.countByLog(log.id);
  }

  @ResolveField(() => Boolean)
  async isLikedByCurrentUser(@Parent() log: Log, @CurrentUser() user: User): Promise<boolean> {
    const currentUser = user;
    if (!currentUser) {
      return false;
    }
    const { log: fetchedLog } = await this.logService.findOne(log.id);
    if (!fetchedLog) {
      return false;
    }
    return fetchedLog.likedBy.some((user) => user.id === currentUser.id);
  }

  @ResolveField(() => Int)
  async likeCount(@Parent() log: Log): Promise<number> {
    const { log: fetchedLog } = await this.logService.findOne(log.id);
    if (!fetchedLog) {
      return 0;
    }
    return fetchedLog.likedBy.length;
  }

  @Mutation(() => Log)
  @UseGuards(Auth0Guard)
  async createLog(@CurrentUser() user: User, @Args('createLogInput') createLogInput: CreateLogInput) {
    return await this.logService.create(user.id, createLogInput);
  }

  @Query(() => PaginatedLog, { name: 'logByPost' })
  @UseGuards(OptionalAuthGuard)
  async findByPost(@Args('findLogByPostInput') findLogByPostInput: FindLogByPostInput) {
    const { logs, totalCount } = await this.logService.findByPost(findLogByPostInput.postId, findLogByPostInput.limit, findLogByPostInput.offset);
    return { logs, totalCount };
  }

  @Mutation(() => Log)
  @UseGuards(Auth0Guard)
  async updateLog(@CurrentUser() user: User, @Args('updateLogInput') updateLogInput: UpdateLogInput) {
    const { log } = await this.logService.findOne(updateLogInput.logId);
    if (!log) {
      throw new Error('Log not found');
    }
    if (log.user.id !== user.id) {
      throw new Error('You are not authorized to update this log');
    }
    const { log: updatedLog } = await this.logService.update(updateLogInput);
    return updatedLog;
  }

  @Mutation(() => Log)
  @UseGuards(Auth0Guard)
  async removeLog(@CurrentUser() user: User, @Args('id', { type: () => Int }) id: number) {
    const { log } = await this.logService.findOne(id);
    if (!log) {
      throw new Error('Log not found');
    }
    if (log.user.id !== user.id) {
      throw new Error('You are not authorized to delete this log');
    }
    const { log: deletedLog } = await this.logService.remove(id);
    if (!deletedLog) {
      throw new Error('Log not found');
    }
    return log;
  }

  @Mutation(() => Log)
  @UseGuards(Auth0Guard)
  async toggleLikeLog(@CurrentUser() user: User, @Args('logId', { type: () => Int }) logId: number) {
    const { log } = await this.logService.findOne(logId);
    if (!log) {
      throw new GraphQLError('Log not found');
    }
    const updatedLog = await this.logService.toggleLike(logId, user.id);
    return updatedLog.log;
  }
}
