// import jwt from 'jsonwebtoken';
// import { Request, Response, NextFunction } from 'express';
// import { config } from '../config/env.js';

// const checkLogin = async (
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   try {
//     const token =
//       req.cookies?.token ||
//       req.headers.authorization?.split(' ')[1];

//     if (!token) {
//       return res.status(401).json({ message: 'Unauthorized access' });
//     }

//     const decoded = jwt.verify(token, config.jwt_secret);
//     req.user = decoded;

//     next();
//   } catch (error) {
//     return res.status(401).json({
//       message: 'Invalid or expired token',
//     });
//   }
// };

// export default checkLogin;
