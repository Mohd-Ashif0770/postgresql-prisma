import { prisma } from "../../../lib/prisma";
import {loginSchema, registerSchema} from "./auth.schema";
import { AppError } from "@/utils/apiError";
import { comparePassword, hashPassword } from "@/utils/hash";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "@/utils/jwt";
import { z } from "zod";
import type { Prisma } from "@/generated/prisma/client";

const TRIAL_DAYS = 30;

type RegisterInput = z.infer<typeof registerSchema>;
type LoginInput = z.infer<typeof loginSchema>;

//! ================= Register =================
export const registerUserService = async (data: RegisterInput) => {
  const {email,password,firstName,lastName,contactNumber,firmType,businessType,demoDate,timeSlot} = data;

  const existingUser = await prisma.user.findUnique({
    where: { email }
  });

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await hashPassword(password);

  const trialStartAt = new Date();
  const trialEndAt = new Date();
  trialEndAt.setDate(trialEndAt.getDate() + TRIAL_DAYS);

  const user = await prisma.$transaction(
    async (tx: Prisma.TransactionClient) => {
      const createdUser = await tx.user.create({
        data: {
          firstName,
          lastName,
          email,
          contactNumber,
          passwordHash,
          firmType,
          businessType,
          trialStartAt,
          trialEndAt,
          isTrialActive: true,
          acceptedTermsAt: new Date()
        }
      });

      if (demoDate && timeSlot) {
        await tx.demoSchedule.create({
          data: {
            userId: createdUser.id,
            demoDate: new Date(demoDate),
            timeSlot
          }
        });
      }

      return createdUser;
    }
  );

  const accessToken = signAccessToken({ id: user.id });
  return { user, accessToken };
};


//! ================= Login =================
export const loginUserService = async (data: LoginInput) => {
  const { email, password, rememberMe  } = data;

  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isValid = await comparePassword(password, user.passwordHash);

  if (!isValid) {
    throw new AppError("Invalid email or password", 401);
  }

  const accessToken = signAccessToken({ id: user.id });

   let refreshToken: string | null = null;

  if (rememberMe) {
    refreshToken = signRefreshToken({ id: user.id });
  }
  return { user, accessToken, refreshToken };
};

//! ================= REFRESH TOKEN =================
export const refreshTokenService = async (refreshToken: string) => {
  if (!refreshToken) {
    throw new AppError("Refresh token missing", 401);
  }

  let payload: { id: string };

  try {
    payload = verifyRefreshToken(refreshToken);
  } catch {
    throw new AppError("Invalid or expired refresh token", 401);
  }

  const user = await prisma.user.findUnique({
    where: { id: payload.id }
  });

  if (!user) {
    throw new AppError("User not found", 401);
  }

  // Issue new tokens
  const newAccessToken = signAccessToken({ id: user.id });
  const newRefreshToken = signRefreshToken({ id: user.id }); // rotation

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken
  };
};