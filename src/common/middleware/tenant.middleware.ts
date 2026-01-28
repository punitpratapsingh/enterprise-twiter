import { Request, Response, NextFunction } from 'express';

export class TenantMiddleware {
  use(req: Request, _: Response, next: NextFunction) {
    req['user'] = {
      userId: req.headers['x-user-id'],
      companyId: req.headers['x-company-id'],
    };
    next();
  }
}
