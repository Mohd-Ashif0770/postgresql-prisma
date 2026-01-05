import jwt, { Secret } from 'jsonwebtoken';
import { config } from '../config/env';

export const generateToken = (userId: string) => {
  return jwt.sign(
    { userId },
    config.jwt_secret as Secret,
    { expiresIn: '1d' }
  );
};
