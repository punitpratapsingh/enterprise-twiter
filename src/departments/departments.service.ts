import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Department } from './department.schema';

@Injectable()
export class DepartmentsService {
  constructor(
    @InjectModel(Department.name)
    private deptModel: Model<Department>,
  ) {}

  findByIds(ids: string[], companyId: string) {
    return this.deptModel.find({ _id: { $in: ids }, companyId });
  }

  findSubtreePaths(path: string, companyId: string) {
    return this.deptModel.find({
      companyId,
      path: { $regex: `^${path}` },
    });
  }
}
