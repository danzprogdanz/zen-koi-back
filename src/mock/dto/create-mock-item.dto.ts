export type MockItemStatus = 'active' | 'inactive' | 'pending';

export interface MockItem {
  id: string;
  name: string;
  description?: string;
  status: MockItemStatus;
  createdAt: string;
  updatedAt: string;
}

export class CreateMockItemDto {
  name!: string;
  description?: string;
  status?: MockItemStatus;
}

export class UpdateMockItemDto {
  name?: string;
  description?: string;
  status?: MockItemStatus;
}
