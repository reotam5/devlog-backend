import { UseGuards } from '@nestjs/common';
import { Args, Int, Mutation, Parent, Query, ResolveField, Resolver } from '@nestjs/graphql';
import { GraphQLError } from 'graphql/error';
import { Auth0Guard, CurrentUser, OptionalAuthGuard } from '../../lib';
import { UpdateUserInput } from './dto/update-user.input';
import { OtherUser } from './entity/other-user.entity';
import { User } from './entity/user.entity';
import { UserService } from './user.service';

@Resolver(() => OtherUser)
export class OtherUserResolver {
  constructor(private readonly userService: UserService) { }

  @ResolveField(() => Int)
  async followerCount(@Parent() user: OtherUser) {
    const { followerCount } = await this.userService.getCounts(user.id);
    return followerCount;
  }

  @ResolveField(() => Int)
  async followingCount(@Parent() user: OtherUser) {
    const { followingCount } = await this.userService.getCounts(user.id);
    return followingCount;
  }

  @ResolveField(() => Boolean)
  async isFollowing(@Parent() user: OtherUser, @CurrentUser() currentUser?: User) {
    if (!currentUser) return false;
    return this.userService.isFollowing(currentUser.id, user.id);
  }
}

@Resolver(() => User)
export class UserResolver {
  constructor(private readonly userService: UserService) { }

  @ResolveField(() => Boolean)
  async isFollowing(@Parent() user: User, @CurrentUser() currentUser?: User) {
    if (!currentUser) return false;
    // Users can't follow themselves, but for consistency in type definition
    if (currentUser.id === user.id) return false;
    return this.userService.isFollowing(currentUser.id, user.id);
  }

  @ResolveField(() => Int)
  async followerCount(@Parent() user: User) {
    const { followerCount } = await this.userService.getCounts(user.id);
    return followerCount;
  }

  @ResolveField(() => Int)
  async followingCount(@Parent() user: User) {
    const { followingCount } = await this.userService.getCounts(user.id);
    return followingCount;
  }

  @Mutation(() => Boolean)
  @UseGuards(Auth0Guard)
  async followUser(@Args('userId') userId: string, @CurrentUser() currentUser: User) {
    await this.userService.followUser(currentUser.id, userId);
    return true;
  }

  @Mutation(() => Boolean)
  @UseGuards(Auth0Guard)
  async unfollowUser(@Args('userId') userId: string, @CurrentUser() currentUser: User) {
    await this.userService.unfollowUser(currentUser.id, userId);
    return true;
  }

  @Query(() => [OtherUser])
  @UseGuards(OptionalAuthGuard)
  async followers(
    @Args('userId') userId: string,
    @Args('limit', { type: () => Int, nullable: true }) limit = 10,
    @Args('offset', { type: () => Int, nullable: true }) offset = 0,
  ) {
    const { users } = await this.userService.getFollowers(userId, limit, offset);
    return users;
  }

  @Query(() => [OtherUser])
  @UseGuards(OptionalAuthGuard)
  async following(
    @Args('userId') userId: string,
    @Args('limit', { type: () => Int, nullable: true }) limit = 10,
    @Args('offset', { type: () => Int, nullable: true }) offset = 0,
  ) {
    const { users } = await this.userService.getFollowing(userId, limit, offset);
    return users;
  }

  @Query(() => User, { name: 'me' })
  @UseGuards(Auth0Guard)
  me(@CurrentUser() user: User) {
    return user;
  }

  @Query(() => OtherUser, { name: 'user', nullable: true })
  @UseGuards(OptionalAuthGuard)
  async getUser(@Args('id') id: string) {
    const { user } = await this.userService.getUser(id);
    if (!user) {
      throw new GraphQLError('User not found');
    }
    return user;
  }

  @Query(() => OtherUser, { name: 'userByUsername', nullable: true })
  @UseGuards(OptionalAuthGuard)
  async getUserByUsername(@Args('username') username: string) {
    const { user } = await this.userService.getUserByUsername(username);
    if (!user) {
      throw new GraphQLError('User not found');
    }
    return user;
  }

  @Mutation(() => User, { name: 'updateUser' })
  @UseGuards(Auth0Guard)
  async updateUser(@Args('request') request: UpdateUserInput) {
    const { user } = await this.userService.updateUser(request);
    if (!user) {
      throw new GraphQLError('User not found');
    }
    return user;
  }

  @Mutation(() => User, { name: 'deleteUser' })
  @UseGuards(Auth0Guard)
  async deleteUser(@CurrentUser() currentUser: User) {
    const { user } = await this.userService.getUser(currentUser.id);
    if (!user) {
      throw new GraphQLError('User not found');
    }
    const { user: deleteduser } = await this.userService.deleteUser(currentUser.id);
    if (!deleteduser) {
      throw new GraphQLError('User not found');
    }
    return user;
  }
}
