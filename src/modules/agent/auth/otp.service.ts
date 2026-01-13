import { prisma } from "@/lib/prisma";
import { AppError } from "@/utils/apiError";
import { generateOtp, hashOtp, verifyOtp } from "@/utils/otp";

const OTP_EXPIRY_MINUTES = 3;
const MAX_ATTEMPTS = 5;

const getPurpose = (type: "PHONE" | "EMAIL") =>
  type === "PHONE" ? "REGISTER_PHONE" : "REGISTER_EMAIL";

export const sendRegisterOtpService = async (type: "PHONE" | "EMAIL", identifier: string) => {

  const purpose = getPurpose(type);

  //prevent spamming same number/email
  const recentOtp = await prisma.otp.findFirst({
    where: {
      identifier,
      purpose,
      createdAt: {
        gt: new Date(Date.now() - 60 * 1000) // 1 min cooldown
      }
    }
  });

  if (recentOtp) {
    throw new AppError("OTP already sent. Please wait.", 429);
  }

  const otp = generateOtp();
  const hashedOtp = await hashOtp(otp);

  await prisma.otp.create({
    data: {
      identifier,
      purpose,
      code: hashedOtp,
      expiresAt: new Date(Date.now() + OTP_EXPIRY_MINUTES * 60 * 1000)
    }
  });

  // TODO: integrate SMS / Email service
  console.log(`REGISTER ${type} OTP for ${identifier}:`, otp);


  return true;
};


// ================= VERIFY REGISTER OTP =================

export const verifyRegisterOtpService = async ( type: "PHONE" | "EMAIL", identifier: string, otp: string) => {
    
  const purpose = getPurpose(type);

  const record = await prisma.otp.findFirst({
    where: {
      identifier,
      purpose,
      verifiedAt: null
    },
    orderBy: { createdAt: "desc" }
  });

  if (!record) {
    throw new AppError("OTP not found", 400);
  }

  if (record.expiresAt < new Date()) {
    throw new AppError("OTP expired", 400);
  }

  if (record.attempts >= MAX_ATTEMPTS) {
    throw new AppError("Too many attempts", 429);
  }

  const isValid = await verifyOtp(otp, record.code);

  if (!isValid) {
    await prisma.otp.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } }
    });
    throw new AppError("Invalid OTP", 400);
  }

  await prisma.otp.update({
    where: { id: record.id },
    data: { verifiedAt: new Date() }
  });

  return true;
};