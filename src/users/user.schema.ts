import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema()
export class User {
  @Prop({ required: true })
  companyId: string;

  @Prop()
  name: string;

  @Prop({ type: [Types.ObjectId], ref: 'Department' })
  departmentIds: Types.ObjectId[];
}

export const UserSchema = SchemaFactory.createForClass(User);
