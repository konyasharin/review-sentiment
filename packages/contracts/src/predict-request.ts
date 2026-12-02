import { z } from 'zod';
import { ReviewSchema } from './review';

export const PredictRequestSchema = z.array(ReviewSchema);
export type PredictRequest = z.infer<typeof PredictRequestSchema>;