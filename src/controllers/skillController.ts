import { Request, Response } from 'express';
import { SkillCategory } from '../models/SkillCategory';
import { AppError } from '../utils/AppError';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const listSkillCategories = asyncHandler(async (req: Request, res: Response) => {
  const isAdmin = Boolean(req.admin);
  const filter = isAdmin ? {} : { isActive: true };
  const categories = await SkillCategory.find(filter).sort({ displayOrder: 1, name: 1 });
  sendSuccess(res, categories);
});

export const getSkillCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await SkillCategory.findById(req.params.id);
  if (!category) throw AppError.notFound('Skill category not found');
  sendSuccess(res, category);
});

export const createSkillCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await SkillCategory.create(req.body);
  sendSuccess(res, category, 201);
});

export const updateSkillCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await SkillCategory.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!category) throw AppError.notFound('Skill category not found');
  sendSuccess(res, category);
});

export const deleteSkillCategory = asyncHandler(async (req: Request, res: Response) => {
  const category = await SkillCategory.findByIdAndDelete(req.params.id);
  if (!category) throw AppError.notFound('Skill category not found');
  sendSuccess(res, { message: 'Skill category deleted' });
});
