import { prisma } from "../../../lib/prisma";
import { loginSchema, registerSchema } from "./auth.schema";
import { AppError } from "@/utils/apiError";
import { comparePassword, hashPassword } from "@/utils/hash";
import {
  signAccessToken,
  signRefreshToken,
} from "@/utils/jwt";
import { z } from "zod";
import type { Prisma } from "@/generated/prisma/client";
import { UserRole } from "@/generated/prisma/client";

type RegisterInput = z.infer<typeof registerSchema>;
type LoginInput = z.infer<typeof loginSchema>;

// ================= Register =================
export const registerUserService = async (data: RegisterInput) => {
  const {
    email,
    password,
    firstName,
    lastName,
    contactNumber,
    companyName,
    firmType,
    businessType
  } = data;

  // ❗ One tenant per registration (OWNER user)
  const existingUser = await prisma.user.findFirst({
    where: { email }
  });

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  const passwordHash = await hashPassword(password);

  // Verify that the contact number has been verified via OTP
  const verified = await prisma.otp.findFirst({
        where: {
            identifier: contactNumber,
            purpose: "REGISTER_PHONE",
            verifiedAt: { not: null }
              }
       });

    if (!verified) {
         throw new AppError("Mobile number not verified", 400);
       }


  const result = await prisma.$transaction(
    async (tx: Prisma.TransactionClient) => {
      // 1️⃣ Create Tenant
      const tenant = await tx.tenant.create({
        data: {
          name: `${firstName}'s Workspace`,
          slug: `${firstName}-${Date.now()}`
        }
      });

      // 2️⃣ Create OWNER User
      const user = await tx.user.create({
    data: {
    tenantId: tenant.id,
    firstName,
    lastName,
    email,
    contactNumber,
    companyName,
    passwordHash,
    phoneVerified:true,
    firmType,
    businessType,
    role: UserRole.OWNER,
    acceptedTermsAt: new Date(),
  }
});


      return { user, tenant };
    }
  );

  // 3️⃣ JWT payload includes tenant + role
  const accessToken = signAccessToken({
    userId: result.user.id,
    tenantId: result.tenant.id,
    role: result.user.role
  });

  return {
    user: result.user,
    accessToken
  };
};

// ================= Login =================
export const loginUserService = async (data: LoginInput) => {
  const { email, password, rememberMe } = data;

  const user = await prisma.user.findFirst({
    where: {
      email,
      status: "ACTIVE"
    }
  });

  if (!user) {
    throw new AppError("Invalid email or password", 401);
  }

  const isValid = await comparePassword(password, user.passwordHash);

  if (!isValid) {
    throw new AppError("Invalid email or password", 401);
  }

  const accessToken = signAccessToken({
    userId: user.id,
    tenantId: user.tenantId,
    role: user.role
  });

  let refreshToken: string | null = null;

  if (rememberMe) {
    refreshToken = signRefreshToken({
      userId: user.id,
      tenantId: user.tenantId,
      role: user.role
    });
  }

  return { user, accessToken, refreshToken };
};

// ================= Refresh Token =================
// export const refreshTokenService = async (refreshToken: string) => {
//   if (!refreshToken) {
//     throw new AppError("Refresh token missing", 401);
//   }

//   let payload: {
//     userId: string;
//     tenantId: string;
//     role: UserRole;
//   };

//   try {
//     payload = verifyRefreshToken(refreshToken);
//   } catch {
//     throw new AppError("Invalid or expired refresh token", 401);
//   }

//   const user = await prisma.user.findUnique({
//     where: { id: payload.userId }
//   });

//   if (!user || user.status !== "ACTIVE") {
//     throw new AppError("User not found or inactive", 401);
//   }

//   const newAccessToken = signAccessToken({
//     userId: user.id,
//     tenantId: user.tenantId,
//     role: user.role
//   });

//   const newRefreshToken = signRefreshToken({
//     userId: user.id,
//     tenantId: user.tenantId,
//     role: user.role
//   });

//   return {
//     accessToken: newAccessToken,
//     refreshToken: newRefreshToken
//   };
// };
