import { Request, Response } from 'express';
import User from '../models/user';

export const activateTrial = async (req: Request, res: Response) => {
  try {
    // const userId = res.locals.userId; // from auth middleware
    const userId = (req as any).userId; // from auth middleware

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Trial already used
    if (user.trialStartedAt) {
      return res.status(400).json({
        message: 'Free trial already activated',
      });
    }

    // const now = new Date();
    // const trialEndsAt = new Date(now);
    // trialEndsAt.setDate(trialEndsAt.getDate() + 30);

    const now = new Date();
    const trialEndsAt = new Date(now.getTime() + 1 * 60 * 1000); // ⏱ 1 minutes

    user.trialStartedAt = now;
    user.trialEndsAt = trialEndsAt;
    user.isTrialActive = true;

    await user.save();

    res.status(200).json({
      message: '1-mimutes free trial activated',
      trialEndsAt,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
