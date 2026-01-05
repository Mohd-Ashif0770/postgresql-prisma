import { Request, Response } from 'express';
import User from '../models/user';

export const premiumFeatures = async (req: Request, res: Response) => {
  try {
    const userId = (req as any).userId;

    const user = await User.findById(userId).select(
      'firstName lastName email trialEndsAt'
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      message: 'Welcome to premium feature 🎉',
      user: {
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
        trialEndsAt: user.trialEndsAt,
      },
    });
  } catch (err) {
    console.error('Premium controller error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
