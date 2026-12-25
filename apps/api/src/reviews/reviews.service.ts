import { Injectable } from '@nestjs/common';
import { PredictStoredRequestDto, PredictStoredResponseDto } from './dtos';
import { DatabaseService } from '../database';
import { DistilbertModel } from '../sentiment';
import { Sentiment } from '@review-sentiment/contracts';

@Injectable()
export class ReviewsService {
  constructor(
    private readonly db: DatabaseService,
    private readonly distilbert: DistilbertModel,
  ) {}

  async predictStored(
    dto: PredictStoredRequestDto,
  ): Promise<PredictStoredResponseDto> {
    const { model } = dto;

    const reviews = await this.db.review.findMany({});
    const startTime = Date.now();
    const sentiments: Sentiment[] = [];
    const latencies: number[] = [];

    for (const review of reviews) {
      const start = performance.now();
      const [sentiment] = await this.distilbert.predict([review]);
      latencies.push(Math.round(performance.now() - start));
      sentiments.push(sentiment);
    }

    await this.db.$transaction(async (tx) => {
      await tx.prediction.deleteMany({
        where: { model },
      });
      await tx.prediction.createMany({
        data: reviews.map((review, i) => {
          return {
            reviewId: review.id,
            model,
            sentiment: sentiments[i],
            latencyMs: latencies[i],
          };
        }),
      });
    });

    return {
      model,
      count: reviews.length,
      durationMs: Date.now() - startTime,
    };
  }
}
