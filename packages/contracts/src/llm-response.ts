import { z } from 'zod';
import { SentimentSchema } from './sentiment';
import { TopicSchema } from './topic';

export const LlmResponseSchema = z.object({
  reason: z
    .string()
    .max(200)
    .describe(
      'One short sentence explaining the sentiment, based only on the review text',
    ),
  topic: TopicSchema,
  sentiment: SentimentSchema,
});

export type LlmResponse = z.infer<typeof LlmResponseSchema>;
