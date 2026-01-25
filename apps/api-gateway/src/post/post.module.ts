import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommentService } from '../comment/comment.service';
import { Comment } from '../comment/entities/comment.entity';
import { Log } from '../log/entities/log.entity';
import { LogService } from '../log/log.service';
import { User } from '../user/entity/user.entity';
import { UserService } from '../user/user.service';
import { Post } from './entities/post.entity';
import { Tag } from './entities/tag.entity';
import { PostResolver } from './post.resolver';
import { PostService } from './post.service';

import { UserModule } from '../user/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([Post, User, Comment, Log, Tag]), UserModule],
  providers: [PostResolver, PostService, CommentService, LogService],
})
export class PostModule { }
