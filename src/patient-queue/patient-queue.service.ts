import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PatientQueue } from '@prisma/client';

@Injectable()
export class PatientQueueService {
  private queue: number[] = []; // in-memory queue of patient IDs

  constructor(private prisma: PrismaService) {}

  async enqueue(patientId: number): Promise<PatientQueue> {
    this.queue.push(patientId); 
    return this.prisma.patientQueue.create({
      data: { patientId },
    });
  }

  async dequeue(): Promise<PatientQueue | null> {
    const patientId = this.queue.shift();
    if (!patientId) return null;

    const nextPatient = await this.prisma.patientQueue.findFirst({
      where: { patientId, status: 'waiting' },
      orderBy: { createdAt: 'asc' },
    });

    if (nextPatient) {
      await this.prisma.patientQueue.update({
        where: { id: nextPatient.id },
        data: { status: 'in-progress' },
      });
    }

    return nextPatient;
  }

  // Get full queue
  async getQueue(): Promise<PatientQueue[]> {
    return this.prisma.patientQueue.findMany({
      orderBy: { createdAt: 'asc' },
    });
  }
}
