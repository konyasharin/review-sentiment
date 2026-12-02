import { z } from 'zod';

export const SentimentSchema = z.enum(['positive', 'negative'])

export type Sentiment = z.infer<typeof SentimentSchema>;
