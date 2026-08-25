import { Request, Response } from 'express';
import { Project } from '../models/Project';
import { AppError } from '../utils/AppError';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const listProjects = asyncHandler(async (req: Request, res: Response) => {
  const isAdmin = Boolean(req.admin);
  const filter: Record<string, unknown> = isAdmin ? {} : { isPublished: true };

  if (req.query.featured === 'true') filter.featured = true;
  if (typeof req.query.technology === 'string') filter.technologies = req.query.technology;
  if (typeof req.query.category === 'string') filter.category = req.query.category;

  const projects = await Project.find(filter).sort({ featured: -1, displayOrder: 1, createdAt: -1 });
  sendSuccess(res, projects);
});

export const getProjectBySlug = asyncHandler(async (req: Request, res: Response) => {
  const isAdmin = Boolean(req.admin);
  const filter: Record<string, unknown> = { slug: req.params.slug };
  if (!isAdmin) filter.isPublished = true;
  const project = await Project.findOne(filter);
  if (!project) throw AppError.notFound('Project not found');
  sendSuccess(res, project);
});

export const getProjectById = asyncHandler(async (req: Request, res: Response) => {
  const project = await Project.findById(req.params.id);
  if (!project) throw AppError.notFound('Project not found');
  sendSuccess(res, project);
});

export const createProject = asyncHandler(async (req: Request, res: Response) => {
  const existing = await Project.findOne({ slug: req.body.slug });
  if (existing) throw AppError.conflict('A project with this slug already exists');
  const project = await Project.create(req.body);
  sendSuccess(res, project, 201);
});

export const updateProject = asyncHandler(async (req: Request, res: Response) => {
  if (req.body.slug) {
    const existing = await Project.findOne({ slug: req.body.slug, _id: { $ne: req.params.id } });
    if (existing) throw AppError.conflict('A project with this slug already exists');
  }
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!project) throw AppError.notFound('Project not found');
  sendSuccess(res, project);
});

export const deleteProject = asyncHandler(async (req: Request, res: Response) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (!project) throw AppError.notFound('Project not found');
  sendSuccess(res, { message: 'Project deleted' });
});
