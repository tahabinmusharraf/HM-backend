import { Module } from '@nestjs/common';
import { PatientHistoryService } from './patient-history.service';
import { PatientHistoryController } from './patient-history.controller';

@Module({
  providers: [PatientHistoryService],
  controllers: [PatientHistoryController]
})
export class PatientHistoryModule {}
