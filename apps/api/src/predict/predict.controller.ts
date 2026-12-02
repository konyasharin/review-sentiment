import { Body, Controller, Post } from '@nestjs/common';
import { PredictRequestDto, PredictResponseDto } from './dtos';
import { ZodResponse } from 'nestjs-zod';

@Controller('predict')
export class PredictController {
  @ZodResponse({ type: PredictResponseDto })
  @Post()
  predict(@Body() dto: PredictRequestDto): PredictResponseDto {
    return dto.map((item) => ({
      ...item,
      sentiment: 'positive',
    }));
  }
}
