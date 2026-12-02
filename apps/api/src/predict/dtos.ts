import { createZodDto } from 'nestjs-zod';
import { PredictRequestSchema } from '@review-sentiment/contracts';

export class PredictDto extends createZodDto(PredictRequestSchema) {}
