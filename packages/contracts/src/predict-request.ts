import { z } from 'zod';
import { ModelSchema } from './model';
import { ReviewSchema } from './review';

export const PredictRequestSchema = z.object({
  model: ModelSchema,
  reviews: z.array(ReviewSchema).min(1),
});
export type PredictRequest = z.infer<typeof PredictRequestSchema>;
