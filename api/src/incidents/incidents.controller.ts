import { Controller, Get, Post, Body } from '@nestjs/common';

@Controller('incidents')
export class IncidentsController {
  private incidents: any[] = [];

  @Get()
  findAll() {
    return this.incidents;
  }

  @Post()
  create(@Body() body: any) {
    const item = {
      id: Date.now(),
      title: body.title || 'Untitled',
      type: body.type || 'Biological Spill',
      lab: body.lab || '',
      description: body.description || '',
      severity: body.severity || 'Medium',
      createdAt: new Date(),
    };
    this.incidents.push(item);
    return item;
  }
}
