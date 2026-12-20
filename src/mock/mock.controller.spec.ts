import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { MockController } from './mock.controller';
import { MockService } from './mock.service';

describe('MockController', () => {
  let controller: MockController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MockController],
      providers: [MockService],
    }).compile();

    controller = module.get<MockController>(MockController);
  });

  it('returns health status with initial items count', () => {
    const health = controller.getHealth();
    expect(health.status).toBe('ok');
    expect(health.mock).toBe(true);
    expect(health.itemsCount).toBe(3);
  });

  it('lists all mock items and filters by status', () => {
    expect(controller.findAll()).toHaveLength(3);
    expect(controller.findAll('active')).toHaveLength(1);
    expect(controller.findAll('pending')[0].id).toBe('mock-2');
  });

  it('returns a single mock item by id and throws when missing', () => {
    expect(controller.findOne('mock-1').name).toBe('Item Alpha');
    expect(() => controller.findOne('inexistente')).toThrow(NotFoundException);
  });

  it('creates, updates and deletes a mock item', () => {
    const created = controller.create({
      name: 'Novo Mock',
      description: 'Criado em teste',
    });
    expect(created.id).toMatch(/^mock-/);
    expect(created.status).toBe('active');

    const updated = controller.update(created.id, {
      name: 'Mock Atualizado',
      status: 'inactive',
    });
    expect(updated.name).toBe('Mock Atualizado');
    expect(updated.status).toBe('inactive');

    const removed = controller.remove(created.id);
    expect(removed).toEqual({ deleted: true, id: created.id });
    expect(() => controller.findOne(created.id)).toThrow(NotFoundException);
  });

  it('echoes received payload', () => {
    const result = controller.echo({ hello: 'world', count: 42 });
    expect(result.echoed).toBe(true);
    expect(result.payload).toEqual({ hello: 'world', count: 42 });
  });
});
