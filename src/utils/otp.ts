import argon2 from "argon2";


export const generateOtp = () =>{
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export const hashOtp = async (otp: string) => {
  return argon2.hash(otp);
};

export const verifyOtp = async (otp: string, hash: string) => {
  return argon2.verify(hash, otp);
};
