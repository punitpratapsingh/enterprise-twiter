import { VisibilityType } from '../tweet.schema';

export class CreateTweetDto {
  content: string;
  visibilityType: VisibilityType;
  departmentIds?: string[];
}
