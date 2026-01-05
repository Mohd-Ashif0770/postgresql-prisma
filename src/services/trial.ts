import User from '../models/user';

export const checkTrialStatus = async (userId: string) => {
  const user = await User.findById(userId);

  if (!user || !user.trialEndsAt) return false;

  if (user.trialEndsAt < new Date()) {
    user.isTrialActive = false;
    await user.save();
    return false;
  }
      
  return user.isTrialActive;
};
