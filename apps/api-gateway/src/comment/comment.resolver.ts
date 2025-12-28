import { UseGuards } from '@nestjs/common';
import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { Auth0Guard, CurrentUser } from 'apps/api-gateway/lib';
import { OtherUser } from '../user/entity/other-user.entity';
import { User } from '../user/entity/user.entity';
import { UserService } from '../user/user.service';
import { CommentService } from './comment.service';
import { CreateCommentInput } from './dto/create-comment.input';
import { FindCommentByLogInput } from './dto/find-comment-by-log.input';
import { UpdateCommentInput } from './dto/update-comment.input';
import { Comment } from './entities/comment.entity';
import { PaginatedComment } from './entities/paginated-comment.entity';

@Resolver(() => Comment)
export class CommentResolver {
  constructor(
    private readonly commentService: CommentService,
    private readonly userService: UserService,
  ) {}

  @ResolveField(() => OtherUser, { nullable: true })
  async user(@Parent() comment: Comment): Promise<User | null> {
    const { comment: fetchedComment } = await this.commentService.findOne(comment.id);
    if (!fetchedComment) {
      return null;
    }
    const { user } = await this.userService.getUser(fetchedComment.user.id);
    if (!user) {
      return null;
    }
    return user;
  }

  @Mutation(() => Comment)
  @UseGuards(Auth0Guard)
  async createComment(@CurrentUser() user: User, @Args('createCommentInput') createCommentInput: CreateCommentInput) {
    return await this.commentService.create(user.id, createCommentInput);
  }

  @Query(() => PaginatedComment, { name: 'commentByLog' })
  async findByLog(@Args('findCommentByLogInput') findCommentByLogInput: FindCommentByLogInput) {
    const { comments, totalCount } = await this.commentService.findByLog(findCommentByLogInput.logId, findCommentByLogInput.limit, findCommentByLogInput.offset);
    return { comments, totalCount };
  }

  @Mutation(() => Comment)
  @UseGuards(Auth0Guard)
  async updateComment(@CurrentUser() user: User, @Args('updateCommentInput') updateCommentInput: UpdateCommentInput) {
    const { comment } = await this.commentService.findOne(updateCommentInput.commentId);
    if (!comment) {
      throw new Error('Comment not found');
    }
    if (comment.user.id !== user.id) {
      throw new Error('You are not authorized to update this comment');
    }
    const { comment: updatedComment } = await this.commentService.update(updateCommentInput);
    console.log(updatedComment);
    return updatedComment;
  }

  @Mutation(() => Comment)
  @UseGuards(Auth0Guard)
  async removeComment(@CurrentUser() user: User, @Args('id', { type: () => Int }) id: number) {
    const { comment } = await this.commentService.findOne(id);
    if (!comment) {
      throw new Error('Comment not found');
    }
    if (comment.user.id !== user.id) {
      throw new Error('You are not authorized to delete this comment');
    }
    const { comment: deletedComment } = await this.commentService.remove(id);
    if (!deletedComment) {
      throw new Error('Comment not found');
    }
    return comment;
  }
}
