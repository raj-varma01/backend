import { Request, Response } from 'express';
import { Experience } from '../models/Experience';
import { AppError } from '../utils/AppError';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const listExperience = asyncHandler(async (req: Request, res: Response) => {
  const isAdmin = Boolean(req.admin);
  const filter = isAdmin ? {} : { isPublished: true };
  const experience = await Experience.find(filter).sort({ startDate: -1, displayOrder: 1 });
  sendSuccess(res, experience);
});

export const getExperience = asyncHandler(async (req: Request, res: Response) => {
  const item = await Experience.findById(req.params.id);
  if (!item) throw AppError.notFound('Experience entry not found');
  sendSuccess(res, item);
});

export const createExperience = asyncHandler(async (req: Request, res: Response) => {
  const item = await Experience.create(req.body);
  sendSuccess(res, item, 201);
});

export const updateExperience = asyncHandler(async (req: Request, res: Response) => {
  const item = await Experience.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) throw AppError.notFound('Experience entry not found');
  sendSuccess(res, item);
});

export const deleteExperience = asyncHandler(async (req: Request, res: Response) => {
  const item = await Experience.findByIdAndDelete(req.params.id);
  if (!item) throw AppError.notFound('Experience entry not found');
  sendSuccess(res, { message: 'Experience entry deleted' });
});
