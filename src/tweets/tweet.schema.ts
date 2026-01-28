import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

export enum VisibilityType {
  COMPANY = 'COMPANY',
  DEPARTMENTS = 'DEPARTMENTS',
  DEPARTMENTS_AND_SUBDEPARTMENTS = 'DEPARTMENTS_AND_SUBDEPARTMENTS',
}

@Schema({ timestamps: true })
export class Tweet {
  @Prop({ required: true })
  companyId: string;

  @Prop({ required: true })
  authorId: string;

  @Prop()
  content: string;

  @Prop({ enum: VisibilityType })
  visibilityType: VisibilityType;

  @Prop({ type: [Types.ObjectId], ref: 'Department' })
  departmentIds: Types.ObjectId[];
}

export const TweetSchema = SchemaFactory.createForClass(Tweet);
