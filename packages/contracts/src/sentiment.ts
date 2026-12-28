import { z } from 'zod';

export const SentimentSchema = z
  .enum(['positive', 'negative'])
  .describe('Overall sentiment of the review');

export type Sentiment = z.infer<typeof SentimentSchema>;
