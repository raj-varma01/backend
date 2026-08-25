import { Schema, model, Document } from 'mongoose';

export interface IExperience extends Document {
  company: string;
  position: string;
  location?: string;
  startDate: Date;
  endDate?: Date | null;
  isCurrent: boolean;
  description?: string;
  responsibilities: string[];
  technologies: string[];
  displayOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const experienceSchema = new Schema<IExperience>(
  {
    company: { type: String, required: true, trim: true },
    position: { type: String, required: true, trim: true },
    location: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    isCurrent: { type: Boolean, default: false },
    description: { type: String },
    responsibilities: { type: [String], default: [] },
    technologies: { type: [String], default: [] },
    displayOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

experienceSchema.index({ startDate: -1 });

export const Experience = model<IExperience>('Experience', experienceSchema);
