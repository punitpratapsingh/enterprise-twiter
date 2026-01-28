import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema()
export class Department {
  @Prop({ required: true })
  companyId: string;

  @Prop()
  name: string;

  @Prop()
  parentId: string;

  @Prop({ required: true })
  path: string; // e.g. root.sales.east
}

export const DepartmentSchema = SchemaFactory.createForClass(Department);
