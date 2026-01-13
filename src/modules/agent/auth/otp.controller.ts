import { Request, Response } from "express";
import { sendRegisterOtpService, verifyRegisterOtpService } from "./otp.service";
import { ApiResponse } from "@/utils/apiResponse";

export const sendRegisterOtpController = async (req: Request, res: Response) => {
  const { type, identifier } = req.body;

  await sendRegisterOtpService(type, identifier);

  return res.status(200).json(
    ApiResponse.success("OTP sent successfully")
  );
};


// ================= VERIFY REGISTER OTP =================
export const verifyRegisterOtpController = async (req: Request,res: Response) => {
    
  const { type, identifier, otp } = req.body;

  await verifyRegisterOtpService(type, identifier, otp);

  return res.status(200).json(
    ApiResponse.success(`${type} OTP verified successfully`)
  );
};