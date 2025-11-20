import { Controller, Post, Get, Param } from '@nestjs/common';
import { PatientQueueService } from './patient-queue.service';

@Controller('patient-queue')
export class PatientQueueController {
  constructor(private readonly queueService: PatientQueueService) {}

  @Post('enqueue/:patientId')
  async enqueuePatient(@Param('patientId') patientId: string) {
    return this.queueService.enqueue(Number(patientId));
  }

  @Post('dequeue')
  async dequeuePatient() {
    return this.queueService.dequeue();
  }

  @Get('get')
  async getQueue() {
    return this.queueService.getQueue();
  }
}
