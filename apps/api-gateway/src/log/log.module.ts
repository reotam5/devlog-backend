import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommentService } from '../comment/comment.service';
import { Comment } from '../comment/entities/comment.entity';
import { Log } from './entities/log.entity';
import { LogResolver } from './log.resolver';
import { LogService } from './log.service';

@Module({
  imports: [TypeOrmModule.forFeature([Log, Comment])],
  providers: [LogResolver, LogService, CommentService],
})
export class LogModule {}
