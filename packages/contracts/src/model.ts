import { z } from 'zod';

export const ModelSchema = z.enum(['distilbert']);

export type Model = z.infer<typeof ModelSchema>;
