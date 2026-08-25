import { Request, Response } from 'express';
import { ContactMessage } from '../models/ContactMessage';
import { AppError } from '../utils/AppError';
import { sendSuccess } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const submitContactMessage = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, message, honeypot } = req.body as {
    name: string;
    email: string;
    message: string;
    honeypot?: string;
  };

  // Honeypot field: real users never fill this hidden field in; bots often do.
  if (honeypot) {
    sendSuccess(res, { message: 'Message received' });
    return;
  }

  await ContactMessage.create({ name, email, message });
  sendSuccess(res, { message: 'Message received' }, 201);
});

export const listContactMessages = asyncHandler(async (_req: Request, res: Response) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  sendSuccess(res, messages);
});

export const deleteContactMessage = asyncHandler(async (req: Request, res: Response) => {
  const item = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!item) throw AppError.notFound('Message not found');
  sendSuccess(res, { message: 'Message deleted' });
});
