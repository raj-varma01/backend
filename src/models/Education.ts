import { Schema, model, Document } from 'mongoose';

export interface IEducation extends Document {
  institution: string;
  degree: string;
  field?: string;
  startDate: Date;
  endDate?: Date | null;
  description?: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const educationSchema = new Schema<IEducation>(
  {
    institution: { type: String, required: true, trim: true },
    degree: { type: String, required: true, trim: true },
    field: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date, default: null },
    description: { type: String },
    displayOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Education = model<IEducation>('Education', educationSchema);
