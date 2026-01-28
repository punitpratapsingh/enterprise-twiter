import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Tweet, TweetSchema } from './tweet.schema';
import { TweetsService } from './tweets.service';
import { TweetsController } from './tweets.controller';
import { UsersModule } from '../users/users.module';
import { DepartmentsModule } from '../departments/departments.module';
import { AclService } from '../acl/acl.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Tweet.name, schema: TweetSchema }]),
    UsersModule,
    DepartmentsModule,
  ],
  controllers: [TweetsController],
  providers: [TweetsService, AclService],
})
export class TweetsModule {}
