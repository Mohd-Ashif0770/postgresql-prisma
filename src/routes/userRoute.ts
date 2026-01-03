// import express from 'express';
// import { register, login, profile } from '../controllers/user';
// const router = express.Router();

// router.post("/register", register)
// router.post("/login", login)
// router.get("/profile", profile)
// export default router;

import { Router } from "express";
import { registerUser } from "../controllers/user";
import { validate } from "../middlewares/zodValidation";
import { registerUserSchema } from "../validators/user.validator";

const router = Router();

router.post("/register", validate(registerUserSchema), registerUser);




export default router;