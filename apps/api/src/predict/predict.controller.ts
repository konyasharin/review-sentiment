import { Body, Controller, Post } from '@nestjs/common';
import { PredictDto } from './dtos';

@Controller('predict')
export class PredictController {
  @Post()
  predict(@Body() dto: PredictDto): any {
    return {
      data: dto.map((item) => ({
        ...item,
        sentiment: 'positive',
      })),
    };
  }
}
