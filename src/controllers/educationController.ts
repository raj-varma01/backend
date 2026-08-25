import { Request, Response } from 'express';
import { Education } from '../models/Education';
import { AppError } from '../utils/AppError';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const listEducation = asyncHandler(async (req: Request, res: Response) => {
  const isAdmin = Boolean(req.admin);
  const filter = isAdmin ? {} : { isPublished: true };
  const education = await Education.find(filter).sort({ startDate: -1, displayOrder: 1 });
  sendSuccess(res, education);
});

export const getEducation = asyncHandler(async (req: Request, res: Response) => {
  const item = await Education.findById(req.params.id);
  if (!item) throw AppError.notFound('Education entry not found');
  sendSuccess(res, item);
});

export const createEducation = asyncHandler(async (req: Request, res: Response) => {
  const item = await Education.create(req.body);
  sendSuccess(res, item, 201);
});

export const updateEducation = asyncHandler(async (req: Request, res: Response) => {
  const item = await Education.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) throw AppError.notFound('Education entry not found');
  sendSuccess(res, item);
});

export const deleteEducation = asyncHandler(async (req: Request, res: Response) => {
  const item = await Education.findByIdAndDelete(req.params.id);
  if (!item) throw AppError.notFound('Education entry not found');
  sendSuccess(res, { message: 'Education entry deleted' });
});
