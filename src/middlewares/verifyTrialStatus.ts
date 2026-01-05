
import { Request, Response, NextFunction } from 'express';
import { checkTrialStatus } from '../services/trial';


export const requireActiveTrial = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // const userId = res.locals.userId;
  const userId = (req as any).userId;
  const isActive = await checkTrialStatus(userId);

  if (!isActive) {
    return res.status(403).json({
      message: 'Your free trial has expired',
    });
  }
  next();
};
