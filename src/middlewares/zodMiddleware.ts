import {Request,Response, NextFunction} from 'express'
import { ZodError, ZodType } from "zod";

const validate = (schema:ZodType) => (req:Request, res:Response, next:NextFunction) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (err) {
    if(err instanceof ZodError){
      return res.status(400).json({
      message: "Validation failed",
      errors: err.issues[0]?.message,      
    });
    }
    
  }
};

export default validate;
