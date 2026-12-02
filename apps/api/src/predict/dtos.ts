import { createZodDto } from 'nestjs-zod';
import {
  PredictRequestSchema,
  PredictResponseSchema,
} from '@review-sentiment/contracts';

export class PredictRequestDto extends createZodDto(PredictRequestSchema) {}
export class PredictResponseDto extends createZodDto(PredictResponseSchema) {}
