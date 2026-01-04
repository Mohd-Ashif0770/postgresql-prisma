import {Request,Response, NextFunction} from 'express'
import { ZodSchema } from "zod";

const validate = (schema:ZodSchema) => (req:Request, res:Response, next:NextFunction) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (err) {
    return res.status(400).json({
      message: "Validation failed",
      errors: err,
    });
  }
};

export default validate;
