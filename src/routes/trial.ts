import { Router } from 'express';
import { activateTrial } from '../controllers/trial';
import { authMiddleware } from '../middlewares/auth';


const router = Router();

router.post('/activate-trial', authMiddleware, activateTrial);



export default router;
