import { z } from 'zod';
import { ModelSchema } from './model';

export const PredictStoredResponseSchema = z.object({
  model: ModelSchema,
  count: z.number().min(0),
  durationMs: z.number().min(0),
});
export type PredictStoredResponse = z.infer<typeof PredictStoredResponseSchema>;
