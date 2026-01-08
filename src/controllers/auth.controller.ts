import { Request, Response } from "express";
import {prisma} from "../lib/prisma";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { signToken } from "../utils/jwt.js";
import { AppError } from "../utils/apiError";
import {ApiResponse} from "../utils/apiResponse"


//!User Register
export const register = async (req: Request, res: Response) => {
  const {firstName,lastName,email, password, contact, address } = req.body;

  if (!firstName || !lastName || !email || !password || !contact || !address) {
      return res
        .status(400)
        .json({ message: 'Please fill all required fields' });
    }

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    // return res.status(400).json({ message: "Email already registered" });    
    throw new AppError("Email already registerd", 400);
  }

  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      firstName,
      lastName,
      email, 
      password: hashedPassword,
      contact,
      address
    },
  });

   
   // AUTO LOGIN AFTER REGISTER
    const token = signToken({ id: user.id });

    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

  res.status(201).json(ApiResponse.success(
    "User registered and logged in successfully",
    { token, user: { id: user.id, email: user.email } }
  ));
};


//! User Login
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    // return res.status(401).json({ message: "Invalid credentials" });
    throw new AppError("Invalid Credential", 401);
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    // return res.status(401).json({ message: "Invalid credentias" });
    throw new AppError("Invalid Credential", 401);      
  }

  const token = signToken({ id: user.id });

  res.status(200).json(ApiResponse.success(
    "User logged in successfully",
    { token, user: { id: user.id, email: user.email }}
  ));
};



export const profile= async(req:Request, res:Response)=>{
  res.status(200).json(ApiResponse.success(
    "User profile fetched successfully"
  ));
}
