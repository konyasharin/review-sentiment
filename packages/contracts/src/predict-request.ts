import { z } from 'zod';
import { ReviewSchema } from './review';

export const PredictRequestSchema = z.array(ReviewSchema).min(1);
export type PredictRequest = z.infer<typeof PredictRequestSchema>;