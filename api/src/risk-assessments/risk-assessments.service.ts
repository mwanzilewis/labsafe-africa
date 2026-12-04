import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'
import { CreateRiskAssessmentDto } from './dto/create-risk-assessment.dto'
import { assessRisk } from './risk-calculator'

@Injectable()
export class RiskAssessmentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateRiskAssessmentDto, userId: number) {
    const { riskScore, classification, controls } = assessRisk(dto.likelihood, dto.severity, dto.hazardType)
    return this.prisma.riskAssessment.create({
      data: {
        title: dto.title,
        hazardType: dto.hazardType,
        agent: dto.agent,
        location: dto.location,
        description: dto.description,
        incidentDetails: dto.incidentDetails,
        likelihood: dto.likelihood,
        severity: dto.severity,
        riskScore,
        classification,
        controls,
        userId: dto.userId ?? userId,
      },
    })
  }

  findAll() {
    return this.prisma.riskAssessment.findMany({ include: { user: { select: { id: true, name: true, email: true } } }, orderBy: { createdAt: 'desc' } })
  }

  async findOne(id: number) {
    const found = await this.prisma.riskAssessment.findUnique({ where: { id }, include: { user: { select: { id: true, name: true, email: true } } } })
    if (!found) throw new NotFoundException('Risk assessment not found')
    return found
  }
}
