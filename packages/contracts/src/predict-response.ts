import { LabeledReviewSchema } from './labeled-review';
import { z } from 'zod';

export const PredictResponseSchema = z.array(LabeledReviewSchema);
export type PredictResponse = z.infer<typeof PredictResponseSchema>;