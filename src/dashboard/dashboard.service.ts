import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  // Get overall summary counts
  async getSummary() {
    const [patients, doctors, appointments, bills, medicines, patientQueue, prescriptions] =
      await Promise.all([
        this.prisma.patient.count(),
        this.prisma.doctor.count(),
        this.prisma.appointment.count(),
        this.prisma.bill.count(),
        this.prisma.medicine.count(),
        this.prisma.patientQueue.count(),
        this.prisma.prescription.count(),
      ]);

    return {
      patients,
      doctors,
      appointments,
      bills,
      medicines,
      waitingPatients: patientQueue,
      prescriptions,
    };
  }

  // Get recent appointments
  async getRecentAppointments(limit = 5) {
    return this.prisma.appointment.findMany({
      orderBy: { startTime: 'desc' },
      take: limit,
      include: { doctor: true, patient: true },
    });
  }

  // Get recent prescriptions
  async getRecentPrescriptions(limit = 5) {
    return this.prisma.prescription.findMany({
      orderBy: { id: 'desc' },
      take: limit,
      include: {
        record: { include: { patient: true, doctor: true } },
        items: { include: { medicine: true } },
      },
    });
  }

  // Get patient waiting list
  async getPatientQueue() {
    return this.prisma.patientQueue.findMany({
      orderBy: { createdAt: 'asc' },
      include: { patient: true },
    });
  }

  // Get recent bills
  async getRecentBills(limit = 5) {
    return this.prisma.bill.findMany({
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: { patient: true },
    });
  }

  // Get all medicines
  async getMedicines() {
    return this.prisma.medicine.findMany({
      orderBy: { createdAt: 'asc' },
    });
  }
}
