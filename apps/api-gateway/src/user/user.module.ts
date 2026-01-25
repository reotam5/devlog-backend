import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserFollow } from './entity/user-follow.entity';
import { User } from './entity/user.entity';
import { OtherUserResolver, UserResolver } from './user.resolver';
import { UserService } from './user.service';

@Module({
  imports: [TypeOrmModule.forFeature([User, UserFollow])],
  providers: [UserResolver, OtherUserResolver, UserService],
  exports: [UserService],
})
export class UserModule { }
