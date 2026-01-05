import { Request, Response, NextFunction } from 'express';
import jwt, { Secret } from 'jsonwebtoken';
import { config } from '../config/env';

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from cookie
    const token = req.cookies?.token || req.headers?.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: 'Unauthorized, token missing',
      });
    }

    const decoded = jwt.verify(token, config.jwt_secret as Secret) as {
      userId: string;
    };

    (req as any).userId = decoded.userId; 
    // res.locals.userId = decoded.userId;
    next();

  } catch (error) {
    return res.status(401).json({
      message: 'Unauthorized, invalid token',
    });
  }
};
