import { Review, Sentiment } from '@review-sentiment/contracts';

export interface SentimentModel {
  predict(reviews: Review[]): Promise<Sentiment[]>;
}
