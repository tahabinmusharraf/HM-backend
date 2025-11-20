import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prescription, PrescriptionMedicine } from '@prisma/client';

@Injectable()
export class PrescriptionService {
  constructor(private prisma: PrismaService) {}

  // Get all prescriptions with record & medicines
  async getAll(): Promise<Prescription[]> {
    return this.prisma.prescription.findMany({
      include: {
        record: {
          include: { patient: true, doctor: true },
        },
        items: { include: { medicine: true } },
      },
      orderBy: { id: 'desc' },
    });
  }

  // Get prescription by ID
  async getById(id: number): Promise<Prescription | null> {
    return this.prisma.prescription.findUnique({
      where: { id },
      include: {
        record: {
          include: { patient: true, doctor: true },
        },
        items: { include: { medicine: true } },
      },
    });
  }

  // Create a prescription
  async create(data: {
    recordId: number;
    description?: string;
    medicines?: { medicineId: number; dosage: string }[];
  }): Promise<Prescription> {
    return this.prisma.prescription.create({
      data: {
        recordId: data.recordId,
        description: data.description,
        items: {
          create: data.medicines?.map((med) => ({
            medicineId: med.medicineId,
            dosage: med.dosage,
          })),
        },
      },
      include: {
        items: { include: { medicine: true } },
      },
    });
  }

  // Add a medicine to an existing prescription
  async addMedicine(prescriptionId: number, medicineId: number, dosage: string): Promise<PrescriptionMedicine> {
    return this.prisma.prescriptionMedicine.create({
      data: {
        prescriptionId,
        medicineId,
        dosage,
      },
      include: { medicine: true },
    });
  }

  // Delete a prescription
  async delete(id: number): Promise<Prescription> {
    return this.prisma.prescription.delete({ where: { id } });
  }
}
