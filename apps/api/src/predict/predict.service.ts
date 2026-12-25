import { Injectable, Logger } from '@nestjs/common';
import { DistilbertModel } from '../sentiment';
import { LabeledReview, Sentiment } from '@review-sentiment/contracts';
import { PredictRequestDto, PredictResponseDto } from './dtos';

@Injectable()
export class PredictService {
  constructor(private readonly distilbert: DistilbertModel) {}

  async predict(dto: PredictRequestDto): Promise<PredictResponseDto> {
    const { reviews } = dto;

    const startTime = Date.now();
    const sentiments: Sentiment[] = [];

    for (const review of reviews) {
      const [sentiment] = await this.distilbert.predict([review]);
      sentiments.push(sentiment);
    }
    Logger.log(`duration: ${Date.now() - startTime}ms`);

    return reviews.map((review, i): LabeledReview => {
      return {
        id: review.id,
        title: review.title,
        content: review.content,
        sentiment: sentiments[i],
      };
    });
  }
}
