import { Controller, Post, Get, Param, Body, Req } from '@nestjs/common'
import { RiskAssessmentsService } from './risk-assessments.service'
import { CreateRiskAssessmentDto } from './dto/create-risk-assessment.dto'

@Controller('risk-assessments')
export class RiskAssessmentsController {
  constructor(private service: RiskAssessmentsService) {}

  @Post()
  create(@Body() dto: CreateRiskAssessmentDto, @Req() req: any) {
    const userId = req.user?.id ?? req.user?.userId ?? dto.userId ?? 1
    return this.service.create(dto, Number(userId))
  }

  @Get()
  findAll() {
    return this.service.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(Number(id))
  }
}
