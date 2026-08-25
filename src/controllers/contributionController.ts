import { Request, Response } from 'express';
import { Contribution } from '../models/Contribution';
import { AppError } from '../utils/AppError';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const listContributions = asyncHandler(async (req: Request, res: Response) => {
  const isAdmin = Boolean(req.admin);
  const filter = isAdmin ? {} : { isPublished: true };
  const items = await Contribution.find(filter).sort({ displayOrder: 1 });
  sendSuccess(res, items);
});

export const getContribution = asyncHandler(async (req: Request, res: Response) => {
  const item = await Contribution.findById(req.params.id);
  if (!item) throw AppError.notFound('Contribution not found');
  sendSuccess(res, item);
});

export const createContribution = asyncHandler(async (req: Request, res: Response) => {
  const item = await Contribution.create(req.body);
  sendSuccess(res, item, 201);
});

export const updateContribution = asyncHandler(async (req: Request, res: Response) => {
  const item = await Contribution.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) throw AppError.notFound('Contribution not found');
  sendSuccess(res, item);
});

export const deleteContribution = asyncHandler(async (req: Request, res: Response) => {
  const item = await Contribution.findByIdAndDelete(req.params.id);
  if (!item) throw AppError.notFound('Contribution not found');
  sendSuccess(res, { message: 'Contribution deleted' });
});
