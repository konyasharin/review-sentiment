import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database';
import { DistilbertModel } from '../sentiment';
import { LabeledReview, Review } from '@review-sentiment/contracts';

@Injectable()
export class PredictService {
  constructor(
    private db: DatabaseService,
    private model: DistilbertModel,
  ) {}

  async predict(reviews: Review[]): Promise<LabeledReview[]> {
    const startTime = Date.now();
    const sentiments = await this.model.predict(reviews);
    const time = Date.now() - startTime;

    console.log(`Time: ${time}ms`);
    return reviews.map((review, i) => ({
      ...review,
      sentiment: sentiments[i],
    }));
  }
}
