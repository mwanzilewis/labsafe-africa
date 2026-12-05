import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { RiskAssessmentsModule } from './risk-assessments/risk-assessments.module';
import { IncidentsController } from './incidents/incidents.controller';

@Module({
  imports: [PrismaModule, RiskAssessmentsModule],
  controllers: [AppController, IncidentsController],
  providers: [AppService],
})
export class AppModule {}