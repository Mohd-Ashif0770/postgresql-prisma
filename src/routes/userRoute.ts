
import { Router } from "express";
import { login, register } from "../controllers/user";
import  validate  from "../middlewares/zodValidation";
import registerUserSchema from "../validators/user.validator";

const router = Router();

router.post("/register", validate(registerUserSchema),register) 
router.post("/login",login) 

export default router;