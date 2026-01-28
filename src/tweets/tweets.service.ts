import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tweet } from './tweet.schema';
import { CreateTweetDto } from './dto/create-tweet.dto';
import { UsersService } from '../users/users.service';
import { DepartmentsService } from '../departments/departments.service';
import { AclService } from '../acl/acl.service';

@Injectable()
export class TweetsService {
  constructor(
    @InjectModel(Tweet.name) private tweetModel: Model<Tweet>,
    private usersService: UsersService,
    private deptService: DepartmentsService,
    private aclService: AclService,
  ) {}

  create(dto: CreateTweetDto, user) {
    return this.tweetModel.create({
      ...dto,
      companyId: user.companyId,
      authorId: user.userId,
    });
  }

  async timeline(user) {
    const userDoc = await this.usersService.findById(
      user.userId,
      user.companyId,
    );

    const userDepts = await this.deptService.findByIds(
      userDoc.departmentIds as any,
      user.companyId,
    );

    const userDeptPaths = userDepts.map(d => d.path);

    const tweets = await this.tweetModel
      .find({ companyId: user.companyId })
      .sort({ createdAt: -1 })
      .populate('departmentIds');

    return tweets.filter(t =>
      this.aclService.canView(t, userDeptPaths, t.departmentIds as any),
    );
  }
}
