// src/patient-history/patient-history.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { mapRecordToDto, PatientHistoryDto } from './dto/patient-history.dto';

@Injectable()
export class PatientHistoryService {
    // Stacks From Gpt
    private recordStack: any[] = []; 

    constructor(private prisma: PrismaService) {}

    async createRecord(dto: PatientHistoryDto) {
        const record = await this.prisma.medicalRecord.create({
            data: {
              ...dto
            }
        });

        this.recordStack.push(record);

        const response = mapRecordToDto(record)
        return response;
    }

    async getPatientRecords(patientId: number) {
        const records = await this.prisma.medicalRecord.findMany({
            where: { patientId },
            orderBy: { recordDate: 'desc' }
        });
        if (records.length === 0) throw new NotFoundException("No record found");

        const response = records.map(mapRecordToDto);
        return response;
    }

    async undoLastRecord() {
        const lastRecord = this.recordStack.pop();
        if (!lastRecord) throw new NotFoundException("No history to undo");

        await this.prisma.medicalRecord.delete({
            where: { id: lastRecord.id }
        });

        const response = mapRecordToDto(lastRecord);
        return response;

    }

   peekLastRecord() {
        if (this.recordStack.length === 0) return null;
        const record = this.recordStack[this.recordStack.length - 1];
        if(!record) throw new NotFoundException("No record found");
        const response = mapRecordToDto(record);
        return response;
    }
}
