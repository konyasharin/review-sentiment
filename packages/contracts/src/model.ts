import { z } from 'zod';

export const ModelSchema = z.enum(['distilbert', 'llm']);

export type Model = z.infer<typeof ModelSchema>;
