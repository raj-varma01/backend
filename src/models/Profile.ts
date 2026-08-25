import { Schema, model, Document } from 'mongoose';

export interface ISocialLink {
  label: string;
  url: string;
  icon?: string;
}

export interface IProfile extends Document {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  phone?: string;
  resumeUrl?: string;
  socials: ISocialLink[];
  yearsOfExperience: number;
  updatedAt: Date;
  createdAt: Date;
}

const socialLinkSchema = new Schema<ISocialLink>(
  {
    label: { type: String, required: true },
    url: { type: String, required: true },
    icon: { type: String },
  },
  { _id: false }
);

const profileSchema = new Schema<IProfile>(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    tagline: { type: String, required: true },
    summary: { type: String, required: true },
    location: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    resumeUrl: { type: String },
    socials: { type: [socialLinkSchema], default: [] },
    yearsOfExperience: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Profile = model<IProfile>('Profile', profileSchema);
