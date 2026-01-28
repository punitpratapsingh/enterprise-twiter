import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TweetsModule } from './tweets/tweets.module';
import { UsersModule } from './users/users.module';
import { DepartmentsModule } from './departments/departments.module';
import { RedisService } from './redis/redis.service';
import { KafkaService } from './kafka/kafka.service';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/enterprise-twitter'),
    UsersModule,
    DepartmentsModule,
    TweetsModule,
  ],
  providers: [RedisService, KafkaService],
})
export class AppModule {}
