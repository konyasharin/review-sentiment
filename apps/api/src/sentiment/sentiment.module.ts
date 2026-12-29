import { Module } from '@nestjs/common';
import { DistilbertModel } from './distilbert.model';
import { LlmModel } from './llm.model';

@Module({
  providers: [DistilbertModel, LlmModel],
  exports: [DistilbertModel, LlmModel],
})
export class SentimentModule {}
