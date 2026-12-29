import { Injectable, OnModuleInit } from '@nestjs/common';
import {
  pipeline,
  TextClassificationPipeline,
} from '@huggingface/transformers';
import {
  Review,
  Sentiment,
  SentimentSchema,
} from '@review-sentiment/contracts';
import { SentimentModel } from './sentiment-model.interface';

@Injectable()
export class DistilbertModel implements OnModuleInit, SentimentModel {
  private classify: TextClassificationPipeline;

  async onModuleInit() {
    this.classify = await pipeline(
      'sentiment-analysis',
      'Xenova/distilbert-base-uncased-finetuned-sst-2-english',
      { dtype: 'q8' },
    );
  }

  async predict(reviews: Review[]): Promise<Sentiment[]> {
    const result = await this.classify(
      reviews.map((review) => `${review.title}. ${review.content}`),
    );

    return result.map((item) =>
      SentimentSchema.parse(item.label.toLowerCase()),
    );
  }
}
