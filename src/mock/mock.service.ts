import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  CreateMockItemDto,
  MockItem,
  MockItemStatus,
  UpdateMockItemDto,
} from './dto/create-mock-item.dto';

@Injectable()
export class MockService {
  // Armazenamento em memória para endpoints de mock (substituir por repositório quando houver banco)
  private readonly items: MockItem[] = [
    {
      id: 'mock-1',
      name: 'Item Alpha',
      description: 'Registro inicial de mock para testes de leitura',
      status: 'active',
      createdAt: '2026-01-01T10:00:00.000Z',
      updatedAt: '2026-01-01T10:00:00.000Z',
    },
    {
      id: 'mock-2',
      name: 'Item Beta',
      description: 'Registro inicial pendente de aprovação',
      status: 'pending',
      createdAt: '2026-01-02T12:30:00.000Z',
      updatedAt: '2026-01-02T12:30:00.000Z',
    },
    {
      id: 'mock-3',
      name: 'Item Gamma',
      description: 'Registro inativo para validação de filtro',
      status: 'inactive',
      createdAt: '2026-01-03T15:45:00.000Z',
      updatedAt: '2026-01-03T15:45:00.000Z',
    },
  ];

  getHealth() {
    return {
      status: 'ok',
      service: 'gattaca-server',
      mock: true,
      timestamp: new Date().toISOString(),
      uptimeSec: Math.floor(process.uptime()),
      itemsCount: this.items.length,
    };
  }

  findAll(status?: MockItemStatus): MockItem[] {
    if (!status) {
      return [...this.items];
    }
    return this.items.filter((item) => item.status === status);
  }

  findOne(id: string): MockItem {
    const item = this.items.find((entry) => entry.id === id);
    if (!item) {
      throw new NotFoundException(`Mock item "${id}" não encontrado`);
    }
    return item;
  }

  create(dto: CreateMockItemDto): MockItem {
    const now = new Date().toISOString();
    const item: MockItem = {
      id: `mock-${randomUUID().slice(0, 8)}`,
      name: dto.name,
      description: dto.description,
      status: dto.status ?? 'active',
      createdAt: now,
      updatedAt: now,
    };
    this.items.push(item);
    return item;
  }

  update(id: string, dto: UpdateMockItemDto): MockItem {
    const item = this.findOne(id);
    if (dto.name !== undefined) item.name = dto.name;
    if (dto.description !== undefined) item.description = dto.description;
    if (dto.status !== undefined) item.status = dto.status;
    item.updatedAt = new Date().toISOString();
    return item;
  }

  remove(id: string): { deleted: true; id: string } {
    const index = this.items.findIndex((entry) => entry.id === id);
    if (index === -1) {
      throw new NotFoundException(`Mock item "${id}" não encontrado`);
    }
    this.items.splice(index, 1);
    return { deleted: true, id };
  }

  echo(payload: Record<string, unknown>) {
    return {
      echoed: true,
      receivedAt: new Date().toISOString(),
      payload,
    };
  }
}
