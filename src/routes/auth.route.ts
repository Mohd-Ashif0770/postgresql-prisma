import { login, register, profile } from "../controllers/auth.controller";
import { Router } from "express";
import validate from "../middlewares/zodMiddleware";
import  userSchema  from "../validations/auth.zodValidation";
import { asyncHandler } from "../utils/asyncWrapper";
import { authMiddleware } from "../middlewares/authMiddleware";


const router:Router =Router();

router.post("/register", validate(userSchema), asyncHandler(register));
router.post("/login", login);
router.get("/profile",authMiddleware, profile);

export default router;