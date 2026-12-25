import { Body, Controller, Post } from '@nestjs/common';
import { PredictStoredRequestDto, PredictStoredResponseDto } from './dtos';
import { ReviewsService } from './reviews.service';
import { ZodResponse } from 'nestjs-zod';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @ZodResponse({ type: PredictStoredResponseDto })
  @Post('predict')
  predictStored(
    @Body() dto: PredictStoredRequestDto,
  ): Promise<PredictStoredResponseDto> {
    return this.reviewsService.predictStored(dto);
  }
}
