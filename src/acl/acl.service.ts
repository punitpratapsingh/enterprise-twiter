import { Injectable } from '@nestjs/common';
import { Department } from '../departments/department.schema';
import { Tweet, VisibilityType } from '../tweets/tweet.schema';

@Injectable()
export class AclService {
  canView(tweet: Tweet, userDeptPaths: string[], tweetDepts: Department[]) {
    if (tweet.visibilityType === VisibilityType.COMPANY) return true;

    if (tweet.visibilityType === VisibilityType.DEPARTMENTS) {
      return tweetDepts.some(d => userDeptPaths.includes(d.path));
    }

    if (tweet.visibilityType === VisibilityType.DEPARTMENTS_AND_SUBDEPARTMENTS) {
      return tweetDepts.some(td =>
        userDeptPaths.some(ud => ud.startsWith(td.path)),
      );
    }
    return false;
  }
}
