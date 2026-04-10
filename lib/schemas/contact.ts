import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  message: z.string().min(10, { message: "Message must be at least 10 characters" }),
  captcha: z.number().min(1, { message: "Please solve the calculation" })
});

export type ContactFormData = z.infer<typeof contactSchema>;