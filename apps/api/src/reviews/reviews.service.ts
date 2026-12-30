import { Injectable } from '@nestjs/common';
import { PredictStoredRequestDto, PredictStoredResponseDto } from './dtos';
import { DatabaseService } from '../database';
import { DistilbertModel, LlmModel } from '../sentiment';
import { Sentiment } from '@review-sentiment/contracts';

@Injectable()
export class ReviewsService {
  constructor(
    private readonly db: DatabaseService,
    private readonly distilbert: DistilbertModel,
    private readonly llm: LlmModel,
  ) {}

  async predictStored(
    dto: PredictStoredRequestDto,
  ): Promise<PredictStoredResponseDto> {
    const { model: modelName } = dto;

    const model = modelName === 'distilbert' ? this.distilbert : this.llm;
    const reviews = await this.db.review.findMany({});
    const startTime = Date.now();
    const sentiments: Sentiment[] = [];
    const latencies: number[] = [];

    if (modelName === 'llm') throw new Error('No LLM response');
    for (const review of reviews) {
      const start = performance.now();
      const [sentiment] = await model.predict([review]);
      latencies.push(Math.round(performance.now() - start));
      sentiments.push(sentiment);
    }

    await this.db.$transaction(async (tx) => {
      await tx.prediction.deleteMany({
        where: { model: modelName },
      });
      await tx.prediction.createMany({
        data: reviews.map((review, i) => {
          return {
            reviewId: review.id,
            model: modelName,
            sentiment: sentiments[i],
            latencyMs: latencies[i],
          };
        }),
      });
    });

    return {
      model: modelName,
      count: reviews.length,
      durationMs: Date.now() - startTime,
    };
  }
}
