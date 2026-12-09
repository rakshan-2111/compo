import { z } from 'zod';

export const projectTypes = [
  'Foundation Web',
  'Custom Software',
  'Mobile App',
  'Product Demo',
  'UI/UX Architecture',
  'Cloud & Support',
] as const;

export const budgetRangesINR = [
  'Under ₹30,000',
  '₹30,000 – ₹75,000',
  '₹75,000 – ₹1,25,000',
  '₹1,25,000 – ₹2,50,000',
  '₹2,50,000+',
] as const;

export const timelines = [
  '2 – 4 weeks',
  '1 – 2 months',
  '2 – 3 months',
  'Flexible',
] as const;

export const contactSubmissionSchema = z.object({
  projectType: z.string().min(2, 'Please select a project discipline.'),
  productInterest: z.string().max(120).optional(),
  budgetINR: z.string().min(2, 'Please select an indicative INR range.'),
  timeline: z.string().min(2, 'Please select a target timeline.'),
  details: z
    .string()
    .min(15, 'Please share at least 15 characters describing your scope.')
    .max(2000, 'Please keep the summary under 2,000 characters.'),
  referenceUrl: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^https?:\/\/.+/.test(val),
      'Please enter a valid URL starting with http:// or https://'
    ),
  name: z.string().min(2, 'Please enter your name.').max(100),
  email: z.string().email('Please enter a valid email address.'),
  phone: z.string().min(8, 'Please enter a valid phone or WhatsApp number.').max(20),
  company: z.string().max(120).optional(),
  websiteHoneypot: z.string().max(0).optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;
