import { Request, Response, NextFunction } from 'express';
import jwt, { Secret } from 'jsonwebtoken';
import { config as appConfig } from '../config/index';
import { AppError } from '../utils/apiError';


export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];

    if (!token) {
      throw new AppError("Unauthorized, token missing", 401);
    }

    const decoded = jwt.verify(token, appConfig.secretKey as Secret) as {
      userId: string;
    };

    req.userId = decoded.userId;
    // res.locals.userId = decoded.userId;
    next();

  } catch (error) {
    next(
      error instanceof AppError
        ? error
        : new AppError("Unauthorized, invalid token", 401)
    );
  }
};
