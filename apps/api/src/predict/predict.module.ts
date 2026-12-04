import { Module } from '@nestjs/common';
import { PredictService } from './predict.service';
import { PredictController } from './predict.controller';
import { SentimentModule } from '../sentiment';

@Module({
  imports: [SentimentModule],
  providers: [PredictService],
  controllers: [PredictController],
})
export class PredictModule {}
