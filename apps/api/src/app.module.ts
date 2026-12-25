import { Module } from '@nestjs/common';
import { DatabaseModule } from './database';
import { PredictModule } from './predict';
import { APP_PIPE } from '@nestjs/core';
import { ZodValidationPipe } from 'nestjs-zod';
import { ReviewsModule } from './reviews';

@Module({
  imports: [DatabaseModule, PredictModule, ReviewsModule],
  providers: [{ provide: APP_PIPE, useClass: ZodValidationPipe }],
})
export class AppModule {}
