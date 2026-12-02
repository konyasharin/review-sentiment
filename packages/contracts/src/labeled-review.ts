import { ReviewSchema } from './review';
import { SentimentSchema} from './sentiment';
import { z } from 'zod';

export const LabeledReviewSchema = ReviewSchema.extend({
  sentiment: SentimentSchema
})

export type LabeledReview = z.infer<typeof LabeledReviewSchema>;