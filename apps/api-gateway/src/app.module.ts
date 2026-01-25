import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { CommentModule } from './comment/comment.module';
import { Comment } from './comment/entities/comment.entity';
import { Log } from './log/entities/log.entity';
import { LogModule } from './log/log.module';
import { Post } from './post/entities/post.entity';
import { Tag } from './post/entities/tag.entity';
import { PostModule } from './post/post.module';
import { UserFollow } from './user/entity/user-follow.entity';
import { User } from './user/entity/user.entity';
import { UserModule } from './user/user.module';
import { LinkPreviewModule } from './link-preview/link-preview.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST,
      port: Number(process.env.DATABASE_PORT),
      username: process.env.DATABASE_USERNAME,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      entities: [User, Post, Log, Comment, Tag, UserFollow],
      synchronize: true,
      ssl: true,
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      sortSchema: true,
      playground: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
    }),
    UserModule,
    AuthModule,
    PostModule,
    LogModule,
    CommentModule,
    LinkPreviewModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
