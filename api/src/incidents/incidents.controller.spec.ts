import { Test, TestingModule } from '@nestjs/testing';
import { IncidentsController } from './incidents.controller';

describe('IncidentsController', () => {
  let controller: IncidentsController;
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IncidentsController],
    }).compile();
    controller = module.get<IncidentsController>(IncidentsController);
  });
  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
  it('should start with empty list', () => {
    expect(controller.findAll()).toEqual([]);
  });
  it('should create an incident and increase count', () => {
    controller.create({ title: 'Blood sample spill in Lab 2', type: 'Biological Spill', lab: 'Lab 2', severity: 'High', description: 'Test spill' });
    const all = controller.findAll();
    expect(all.length).toBe(1);
    expect(all[0].title).toBe('Blood sample spill in Lab 2');
  });
  it('should default severity to Medium if missing', () => {
    const created: any = controller.create({ title: 'Test' });
    expect(created.severity).toBe('Medium');
  });
  it('should assign an id and timestamp', () => {
    const created: any = controller.create({ title: 'Test' });
    expect(created.id).toBeDefined();
    expect(created.createdAt).toBeDefined();
  });
});
