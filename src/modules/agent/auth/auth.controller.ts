import { Request, Response } from "express";
import {
  loginUserService,
  registerUserService
} from "./auth.service";
import { ApiResponse } from "@/utils/apiResponse";

// ================= Register =================
export const registerController = async (req: Request, res: Response) => {
  const { user, accessToken } = await registerUserService(req.body);


  // auto login
  res.cookie("access_token", accessToken, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 1 day
  });

  return res.status(201).json(
    ApiResponse.success("User registered and logged in successfully", {
      id: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId
    })
  );
};

// ================= Login =================
export const loginController = async (req: Request, res: Response) => {
  const { user, accessToken, refreshToken } = await loginUserService(req.body);

  res.cookie("access_token", accessToken, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 1 day
  });

  if (refreshToken) {
    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      maxAge: 15 * 24 * 60 * 60 * 1000 // 15 days
    });
  }

  return res.status(200).json(
    ApiResponse.success("User logged in successfully", {
      id: user.id,
      email: user.email,
      role: user.role,
      tenantId: user.tenantId
    })
  );
};

// ================= Refresh Token =================
// export const refreshController = async (req: Request, res: Response) => {
//   const refreshToken = req.cookies?.refresh_token;

//   const {
//     accessToken,
//     refreshToken: newRefreshToken
//   } = await refreshTokenService(refreshToken);

//   res.cookie("access_token", accessToken, {
//     httpOnly: true,
//     maxAge: 24 * 60 * 60 * 1000 // 1 day
//   });

//   res.cookie("refresh_token", newRefreshToken, {
//     httpOnly: true,
//     maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
//   });

//   return res
//     .status(200)
//     .json(ApiResponse.success("Token refreshed successfully"));
// };
