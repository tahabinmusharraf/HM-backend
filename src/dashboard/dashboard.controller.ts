import { Controller, Get, Query } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  getSummary() {
    return this.dashboardService.getSummary();
  }

  @Get('recent-appointments')
  getRecentAppointments(@Query('limit') limit?: string) {
    return this.dashboardService.getRecentAppointments(Number(limit) || 5);
  }

  @Get('recent-prescriptions')
  getRecentPrescriptions(@Query('limit') limit?: string) {
    return this.dashboardService.getRecentPrescriptions(Number(limit) || 5);
  }

  @Get('patient-queue')
  getPatientQueue() {
    return this.dashboardService.getPatientQueue();
  }

  @Get('recent-bills')
  getRecentBills(@Query('limit') limit?: string) {
    return this.dashboardService.getRecentBills(Number(limit) || 5);
  }

  @Get('medicines')
  getMedicines() {
    return this.dashboardService.getMedicines();
  }
}
