import { Schema, model, Document } from 'mongoose';

export interface ISkillItem {
  name: string;
  icon?: string;
  proficiency?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  yearsOfExperience?: number;
  displayOrder: number;
}

export interface ISkillCategory extends Document {
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  skills: ISkillItem[];
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const skillItemSchema = new Schema<ISkillItem>(
  {
    name: { type: String, required: true, trim: true },
    icon: { type: String },
    proficiency: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      default: 'advanced',
    },
    yearsOfExperience: { type: Number, min: 0 },
    displayOrder: { type: Number, default: 0 },
  },
  { _id: false }
);

const skillCategorySchema = new Schema<ISkillCategory>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: String },
    icon: { type: String },
    skills: { type: [skillItemSchema], default: [] },
    displayOrder: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

skillCategorySchema.index({ displayOrder: 1 });

export const SkillCategory = model<ISkillCategory>('SkillCategory', skillCategorySchema);
