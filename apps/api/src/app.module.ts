import { Module } from '@nestjs/common';
import { DatabaseModule } from './database';
import { PredictModule } from './predict';

@Module({
  imports: [DatabaseModule, PredictModule],
})
export class AppModule {}
