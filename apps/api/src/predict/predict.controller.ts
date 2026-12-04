import { Body, Controller, Post } from '@nestjs/common';
import { PredictRequestDto, PredictResponseDto } from './dtos';
import { ZodResponse } from 'nestjs-zod';
import { PredictService } from './predict.service';

@Controller('predict')
export class PredictController {
  constructor(private service: PredictService) {}

  @ZodResponse({ type: PredictResponseDto })
  @Post()
  predict(@Body() dto: PredictRequestDto): Promise<PredictResponseDto> {
    return this.service.predict(dto);
  }
}
