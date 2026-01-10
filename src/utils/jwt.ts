import jwt from "jsonwebtoken";
import { config } from "../config/index";

export const signAccessToken = (payload: object) => {
  return jwt.sign(payload, config.secretKey, { expiresIn: "1d" });
};


export const signRefreshToken = (payload: object) => {
  return jwt.sign(payload, config.secretKey, { expiresIn: "15d" });
};

export const verifyRefreshToken = (token: string) => {
  return jwt.verify(token, config.secretKey) as { id: string };
};
