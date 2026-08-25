import { Schema, model, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  slug: string;
  category?: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  image?: string;
  gallery: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  status: 'completed' | 'in-progress' | 'archived';
  features: string[];
  challenges: string[];
  startDate?: Date;
  endDate?: Date;
  displayOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const projectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    technologies: { type: [String], default: [] },
    image: { type: String },
    gallery: { type: [String], default: [] },
    githubUrl: { type: String },
    liveUrl: { type: String },
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['completed', 'in-progress', 'archived'],
      default: 'completed',
    },
    features: { type: [String], default: [] },
    challenges: { type: [String], default: [] },
    startDate: { type: Date },
    endDate: { type: Date },
    displayOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

projectSchema.index({ slug: 1 });
projectSchema.index({ featured: 1, displayOrder: 1 });

export const Project = model<IProject>('Project', projectSchema);
