import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { AppointmentStatus } from '@prisma/client';

@Controller('appointments')
export class AppointmentController {
  constructor(private readonly appointmentService: AppointmentService) {}

  @Get()
  getAll() {
    return this.appointmentService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.appointmentService.getById(Number(id));
  }

  @Post()
  create(@Body() body: { doctorId: number; patientId: number; startTime: string; endTime: string }) {
    return this.appointmentService.create({
      doctorId: body.doctorId,
      patientId: body.patientId,
      startTime: new Date(body.startTime),
      endTime: new Date(body.endTime),
    });
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: AppointmentStatus }) {
    return this.appointmentService.updateStatus(Number(id), body.status);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.appointmentService.delete(Number(id));
  }
}
