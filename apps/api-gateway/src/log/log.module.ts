import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommentService } from '../comment/comment.service';
import { Comment } from '../comment/entities/comment.entity';
import { User } from '../user/entity/user.entity';
import { UserService } from '../user/user.service';
import { Log } from './entities/log.entity';
import { LogResolver } from './log.resolver';
import { LogService } from './log.service';

@Module({
  imports: [TypeOrmModule.forFeature([Log, Comment, User])],
  providers: [LogResolver, LogService, CommentService, UserService],
})
export class LogModule {}
