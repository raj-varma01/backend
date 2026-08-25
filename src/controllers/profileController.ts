import { Request, Response } from 'express';
import { Profile } from '../models/Profile';
import { AppError } from '../utils/AppError';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const getProfile = asyncHandler(async (_req: Request, res: Response) => {
  const profile = await Profile.findOne();
  if (!profile) throw AppError.notFound('Profile not found');
  sendSuccess(res, profile);
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const profile = await Profile.findOneAndUpdate({}, req.body, {
    new: true,
    upsert: true,
    runValidators: true,
  });
  sendSuccess(res, profile);
});
