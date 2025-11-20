import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';
import { PrescriptionService } from './prescription.service';

@Controller('prescriptions')
export class PrescriptionController {
  constructor(private readonly prescriptionService: PrescriptionService) {}

  @Get()
  getAll() {
    return this.prescriptionService.getAll();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.prescriptionService.getById(Number(id));
  }

  @Post()
  create(@Body() body: { recordId: number; description?: string; medicines?: { medicineId: number; dosage: string }[] }) {
    return this.prescriptionService.create(body);
  }

  @Post(':id/add-medicine')
  addMedicine(@Param('id') id: string, @Body() body: { medicineId: number; dosage: string }) {
    return this.prescriptionService.addMedicine(Number(id), body.medicineId, body.dosage);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.prescriptionService.delete(Number(id));
  }
}
