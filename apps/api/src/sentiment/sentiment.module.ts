import { Module } from '@nestjs/common';
import { DistilbertModel } from './distilbert.model';

@Module({
  providers: [DistilbertModel],
  exports: [DistilbertModel],
})
export class SentimentModule {}
