import { Module } from '@nestjs/common';
import { PatientQueueService } from './patient-queue.service';
import { PatientQueueController } from './patient-queue.controller';

@Module({
  providers: [PatientQueueService],
  controllers: [PatientQueueController]
})
export class PatientQueueModule {}
