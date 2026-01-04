import User from '../models/user';
import jwt, { Secret } from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import {Request,Response} from 'express'
import dotenv from 'dotenv';
import { config } from '../config/env';

dotenv.config();

export const register = async (req: Request, res:Response) => {
  const { firstName, lastName, email,contact, password, address} = req.body;

  try {
    if (!firstName || !lastName || !email || !password || !address || !contact) {
      return res
        .status(400)
        .json({ message: 'Please fill all required fields' });
    }

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res
        .status(400)
        .json({ message: 'User already registered, please login' });
    }

    const hashPass = await bcrypt.hash(password, 10);
    const user = await User.create({
      firstName,
      lastName,
      email,
      password: hashPass,
      contact,
      address,
    });

    res
      .status(201)
      .json({ msg: 'Registration Successful', user });
  } catch (err) {
    console.log('Error in register user:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


//! User Login

export const login = async (req:Request, res:Response) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ message: 'User not found, please register first' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Wrong password' });
    }

    const token = jwt.sign(
      { userId: user._id },
      config.jwt_secret as Secret,
      { expiresIn: '1d' }
    );

    res.cookie('token', token, { httpOnly: true });

    return res.status(200).json({
      message: 'Login successful',
      user: { id: user._id, email: user.email },
      token,
    });
  } catch (err) {
    console.log('Error in login user:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

export const profile = async(req:Request, res:Response)=>{
  res.status(200).json({msg:'Profile Accessed'})
}