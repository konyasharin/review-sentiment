import type { LabeledReview } from '@review-sentiment/contracts';

export type PredictResponse = {
  data: LabeledReview[];
};
