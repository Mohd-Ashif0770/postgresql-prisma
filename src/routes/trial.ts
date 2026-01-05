import { Router } from 'express';
import { activateTrial } from '../controllers/trial';
import { authMiddleware } from '../middlewares/auth';
import { premiumFeatures } from '../controllers/premiumFeatures';
import {requireActiveTrial} from '../middlewares/verifyTrialStatus'


const router = Router();

router.post('/activate-trial', authMiddleware, activateTrial);
router.get('/premium-features', authMiddleware,requireActiveTrial, premiumFeatures);

export default router;
