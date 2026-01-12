import { Router } from "express";
import {registerController, loginController} from "./auth.controller";
import { asyncHandler } from "@/utils/asyncWrapper";
import { loginSchema, registerSchema } from "./auth.schema";
import validate from "@/middlewares/zodMiddleware";

const router:Router = Router();

router.post("/register", validate(registerSchema), asyncHandler(registerController));

router.post("/login", validate(loginSchema), asyncHandler(loginController));

// Uses refresh token from httpOnly cookie
// router.post("/refresh", asyncHandler(refreshController));

export default router;
