// import bcrypt from "bcryptjs";
import argon2 from "argon2";


//!argon2
export const hashPassword = async (password: string) => {
  return argon2.hash(password);
};

export const comparePassword = async (
  password: string,
  hashedPassword: string
) => {
  return argon2.verify(hashedPassword, password)
};



