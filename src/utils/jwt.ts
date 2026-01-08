import jwt from "jsonwebtoken";
import { config } from "../config/index";

export const signToken = (payload: object) => {
  return jwt.sign(payload, config.secretKey, { expiresIn: "1d" });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, config.secretKey);
};
