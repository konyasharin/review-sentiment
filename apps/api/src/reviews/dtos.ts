import { createZodDto } from 'nestjs-zod';
import {
  PredictStoredRequestSchema,
  PredictStoredResponseSchema,
} from '@review-sentiment/contracts';

export class PredictStoredRequestDto extends createZodDto(
  PredictStoredRequestSchema,
) {}
export class PredictStoredResponseDto extends createZodDto(
  PredictStoredResponseSchema,
) {}
