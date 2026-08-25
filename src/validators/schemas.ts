import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const skillItemSchema = z.object({
  name: z.string().min(1),
  icon: z.string().optional(),
  proficiency: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).optional(),
  yearsOfExperience: z.number().min(0).optional(),
  displayOrder: z.number().default(0),
});

export const skillCategorySchema = z.object({
  name: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, 'slug must be lowercase, alphanumeric with dashes'),
  description: z.string().optional(),
  icon: z.string().optional(),
  skills: z.array(skillItemSchema).default([]),
  displayOrder: z.number().default(0),
  isActive: z.boolean().default(true),
});

export const skillCategoryUpdateSchema = skillCategorySchema.partial();

export const experienceSchema = z.object({
  company: z.string().min(1),
  position: z.string().min(1),
  location: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().nullable().optional(),
  isCurrent: z.boolean().default(false),
  description: z.string().optional(),
  responsibilities: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  displayOrder: z.number().default(0),
  isPublished: z.boolean().default(true),
});

export const experienceUpdateSchema = experienceSchema.partial();

export const projectSchema = z.object({
  title: z.string().min(1),
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, 'slug must be lowercase, alphanumeric with dashes'),
  category: z.string().optional(),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  technologies: z.array(z.string()).default([]),
  image: z.string().optional(),
  gallery: z.array(z.string()).default([]),
  githubUrl: z.string().url().optional().or(z.literal('')),
  liveUrl: z.string().url().optional().or(z.literal('')),
  featured: z.boolean().default(false),
  status: z.enum(['completed', 'in-progress', 'archived']).default('completed'),
  features: z.array(z.string()).default([]),
  challenges: z.array(z.string()).default([]),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  displayOrder: z.number().default(0),
  isPublished: z.boolean().default(true),
});

export const projectUpdateSchema = projectSchema.partial();

export const educationSchema = z.object({
  institution: z.string().min(1),
  degree: z.string().min(1),
  field: z.string().optional(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date().nullable().optional(),
  description: z.string().optional(),
  displayOrder: z.number().default(0),
  isPublished: z.boolean().default(true),
});

export const educationUpdateSchema = educationSchema.partial();

export const contributionSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().optional(),
  displayOrder: z.number().default(0),
  isPublished: z.boolean().default(true),
});

export const contributionUpdateSchema = contributionSchema.partial();

export const profileUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  title: z.string().min(1).optional(),
  tagline: z.string().min(1).optional(),
  summary: z.string().min(1).optional(),
  location: z.string().min(1).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  resumeUrl: z.string().optional(),
  socials: z
    .array(z.object({ label: z.string(), url: z.string(), icon: z.string().optional() }))
    .optional(),
  yearsOfExperience: z.number().min(0).optional(),
});

export const contactMessageSchema = z.object({
  name: z.string().min(1).max(120),
  email: z.string().email(),
  message: z.string().min(10).max(5000),
  honeypot: z.string().max(0).optional(),
});

export const mongoIdParamSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id format'),
});
