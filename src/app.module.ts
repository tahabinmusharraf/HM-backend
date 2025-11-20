import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { Middleware } from './common/middleware';
import { PatientHistoryModule } from './patient-history/patient-history.module';
import { PatientQueueModule } from './patient-queue/patient-queue.module';
import { MedicineLinkedListModule } from './Medicines/medicine-linked-list.module';
import { AppointmentModule } from './appointment/appointment.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { PrescriptionModule } from './prescription/prescription.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true
  }), AuthModule, PrismaModule, UserModule, JwtModule, PatientHistoryModule, PatientQueueModule, MedicineLinkedListModule, AppointmentModule, DashboardModule, PrescriptionModule],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(Middleware)
      .exclude(
        { path: 'auth/signup', method: RequestMethod.POST },
        { path: 'auth/signin', method: RequestMethod.POST },
        { path: 'user/create', method: RequestMethod.POST},
      )
      .forRoutes('*')
  }
}
