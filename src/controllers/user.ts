import User from '../models/user';
import jwt, { Secret } from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import dotenv from 'dotenv';
import { config } from '../config/env';
import { generateToken } from '../utils/generateToken';

dotenv.config();

//! REGISTER (AUTO LOGIN) 
export const register = async (req: Request, res: Response) => {
  const { firstName, lastName, email, contact, password, address } = req.body;

  try {
    if (!firstName || !lastName || !email || !password || !contact) {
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
      ...(address && { address }),
    });

    // AUTO LOGIN AFTER REGISTER
    const token = generateToken(user._id.toString());

    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      message: 'User registered and logged in successfully',
      user: {
        id: user._id,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    console.log('Error in register user:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


//! LOGIN 
export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'User not found, please register first' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Wrong password' });
    }

    const token = generateToken(user._id.toString());

    res.cookie('token', token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        email: user.email,
      },
      token,
    });
  } catch (err) {
    console.log('Error in login user:', err);
    res.status(500).json({ message: 'Server error' });
  }
};


//! ================= PROFILE =================
export const profile = async (req: Request, res: Response) => {
  res.status(200).json({ msg: 'Profile Accessed' });
};
