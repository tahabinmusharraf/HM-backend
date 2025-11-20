// src/patient-history/patient-history.controller.ts
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PatientHistoryService } from './patient-history.service';
import { PatientHistoryDto } from './dto/patient-history.dto';

@Controller('patient-history')
export class PatientHistoryController {
    constructor(private historyService: PatientHistoryService) {}

    // Create new record
    @Post('create')
    createRecord(@Body() dto: PatientHistoryDto) {
        return this.historyService.createRecord(dto);
    }

    // Get all records for a patient
    @Get('patient/:patientId')
    getPatientRecords(@Param('patientId') patientId: string) {
        return this.historyService.getPatientRecords(Number(patientId));
    }

    // Undo last action
    @Post('undo')
    undoLastRecord() {
        return this.historyService.undoLastRecord();
    }

    // Peek last action
    @Get('peek')
    peekLastRecord() {
        return this.historyService.peekLastRecord();
    }
}
