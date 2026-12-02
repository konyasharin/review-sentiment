import { z } from 'zod';

export const ReviewSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.string(),
})

export type Review = z.infer<typeof ReviewSchema>;