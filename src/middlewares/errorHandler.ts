import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/apiError";
import { ApiResponse } from "../utils/apiResponse";

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction // 👈 REQUIRED
) => {
    // console.log(err instanceof AppError, err);

  if (err instanceof AppError) {
    return res
      .status(err.statusCode)
      .json(ApiResponse.error(err.message));
  }

  console.error(err);

  return res
    .status(500)
    .json(ApiResponse.error("Internal Server Error"));
    next();
};
