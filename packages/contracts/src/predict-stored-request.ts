import { z } from 'zod';
import { ModelSchema } from './model';

export const PredictStoredRequestSchema = z.object({
  model: ModelSchema,
});
export type PredictStoredRequest = z.infer<typeof PredictStoredRequestSchema>;
