import { Module } from '@nestjs/common';
import { DatabaseModule } from './database';
import { PredictModule } from './predict';
import { APP_PIPE } from '@nestjs/core';
import { ZodValidationPipe } from 'nestjs-zod';

@Module({
  imports: [DatabaseModule, PredictModule],
  providers: [{ provide: APP_PIPE, useClass: ZodValidationPipe }],
})
export class AppModule {}
