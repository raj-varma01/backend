import { Schema, model, Document } from 'mongoose';

export interface IContribution extends Document {
  title: string;
  description: string;
  icon?: string;
  displayOrder: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const contributionSchema = new Schema<IContribution>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    icon: { type: String },
    displayOrder: { type: Number, default: 0 },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Contribution = model<IContribution>('Contribution', contributionSchema);
