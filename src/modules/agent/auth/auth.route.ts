import { Router } from "express";
import {registerController, loginController} from "./auth.controller";
import { asyncHandler } from "@/utils/asyncWrapper";
import { loginSchema, registerSchema } from "./auth.schema";
import validate from "@/middlewares/zodMiddleware";
import { sendRegisterOtpController, verifyRegisterOtpController } from "./otp.controller";
import { sendRegisterOtpSchema, verifyRegisterOtpSchema } from "./otp.schema";

const router:Router = Router();

router.post("/register", validate(registerSchema), asyncHandler(registerController));
router.post("/login", validate(loginSchema), asyncHandler(loginController));

// OTP Routes
router.post("/register/send-otp", validate(sendRegisterOtpSchema),  asyncHandler(sendRegisterOtpController));
router.post("/register/verify-otp", validate(verifyRegisterOtpSchema), asyncHandler(verifyRegisterOtpController));

// Uses refresh token from httpOnly cookie
// router.post("/refresh", asyncHandler(refreshController));

export default router;
