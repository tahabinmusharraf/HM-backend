import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Appointment, AppointmentStatus } from '@prisma/client';

@Injectable()
export class AppointmentService {
  constructor(private prisma: PrismaService) {}

  // Get all appointments
  async getAll(): Promise<Appointment[]> {
    return this.prisma.appointment.findMany({
      include: { doctor: true, patient: true },
      orderBy: { startTime: 'asc' },
    });
  }

  // Get appointment by ID
  async getById(id: number): Promise<Appointment | null> {
    return this.prisma.appointment.findUnique({
      where: { id },
      include: { doctor: true, patient: true },
    });
  }

  // Create a new appointment
  async create(data: {
    doctorId: number;
    patientId: number;
    startTime: Date;
    endTime: Date;
  }): Promise<Appointment> {
    return this.prisma.appointment.create({
      data: {
        doctorId: data.doctorId,
        patientId: data.patientId,
        startTime: data.startTime,
        endTime: data.endTime,
        status: AppointmentStatus.PENDING,
      },
    });
  }

  // Update appointment status
  async updateStatus(id: number, status: AppointmentStatus): Promise<Appointment> {
    return this.prisma.appointment.update({
      where: { id },
      data: { status },
    });
  }

  // Delete appointment
  async delete(id: number): Promise<Appointment> {
    return this.prisma.appointment.delete({
      where: { id },
    });
  }
}
