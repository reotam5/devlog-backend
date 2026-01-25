import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UpdateUserInput } from './dto/update-user.input';
import { User } from './entity/user.entity';

import { UserFollow } from './entity/user-follow.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(UserFollow)
    private userFollowRepository: Repository<UserFollow>,
  ) { }

  async getUser(id: string) {
    const user = await this.usersRepository.findOneBy({ id: id });
    return { user };
  }

  async getUserByUsername(username: string) {
    let user = await this.usersRepository.findOneBy({ username: username });
    if (!user) {
      user = await this.usersRepository.findOneBy({ id: username });
    }
    return { user };
  }

  async updateUser(request: UpdateUserInput) {
    const user = await this.usersRepository.findOneBy({ id: request.id });
    if (!user) {
      return { user: undefined };
    }
    await this.usersRepository.update(
      {
        id: request.id,
      },
      {
        name: request.name ?? user.name,
        username: request.username !== undefined ? request.username : user.username,
        picture: request.picture !== undefined ? request.picture : user.picture,
        bio: request.bio !== undefined ? request.bio : user.bio,
        banner: request.banner !== undefined ? request.banner : user.banner,
        bannerPosition: request.bannerPosition !== undefined ? request.bannerPosition : user.bannerPosition,
        bannerPositionX: request.bannerPositionX !== undefined ? request.bannerPositionX : user.bannerPositionX,
        bannerScale: request.bannerScale !== undefined ? request.bannerScale : user.bannerScale,
        avatarPosition: request.avatarPosition !== undefined ? request.avatarPosition : user.avatarPosition,
        avatarPositionX: request.avatarPositionX !== undefined ? request.avatarPositionX : user.avatarPositionX,
        avatarScale: request.avatarScale !== undefined ? request.avatarScale : user.avatarScale,
        settings: request.settings !== undefined ? { ...user.settings, ...request.settings } : user.settings,
      },
    );
    return { user: await this.usersRepository.findOneBy({ id: request.id }) };
  }

  async deleteUser(id: string) {
    const user = await this.usersRepository.findOneBy({ id: id });
    if (!user) {
      return { user: undefined };
    }
    const deletedUser = await this.usersRepository.remove(user);
    return { user: deletedUser };
  }

  async followUser(followerId: string, followingId: string) {
    if (followerId === followingId) {
      throw new Error("Cannot follow yourself");
    }
    const existing = await this.userFollowRepository.findOne({
      where: { follower: { id: followerId }, following: { id: followingId } },
    });
    if (existing) return existing;

    const follow = this.userFollowRepository.create({
      follower: { id: followerId },
      following: { id: followingId },
    });
    return this.userFollowRepository.save(follow);
  }

  async unfollowUser(followerId: string, followingId: string) {
    const existing = await this.userFollowRepository.findOne({
      where: { follower: { id: followerId }, following: { id: followingId } },
    });
    if (!existing) return null;
    return this.userFollowRepository.remove(existing);
  }

  async getCounts(userId: string) {
    const followerCount = await this.userFollowRepository.count({
      where: { following: { id: userId } },
    });
    const followingCount = await this.userFollowRepository.count({
      where: { follower: { id: userId } },
    });
    return { followerCount, followingCount };
  }

  async isFollowing(followerId: string, followingId: string) {
    const count = await this.userFollowRepository.count({
      where: { follower: { id: followerId }, following: { id: followingId } },
    });
    return count > 0;
  }

  async getFollowers(userId: string, limit: number, offset: number) {
    const [follows, total] = await this.userFollowRepository.findAndCount({
      where: { following: { id: userId } },
      relations: ['follower'],
      take: limit,
      skip: offset,
    });
    return {
      users: follows.map(f => f.follower),
      total,
    };
  }

  async getFollowing(userId: string, limit: number, offset: number) {
    const [follows, total] = await this.userFollowRepository.findAndCount({
      where: { follower: { id: userId } },
      relations: ['following'],
      take: limit,
      skip: offset,
    });
    return {
      users: follows.map(f => f.following),
      total,
    };
  }
}
