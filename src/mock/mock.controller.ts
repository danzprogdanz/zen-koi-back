import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import {
  CreateMockItemDto,
  MockItemStatus,
  UpdateMockItemDto,
} from './dto/create-mock-item.dto';
import { MockService } from './mock.service';

@Controller('mock')
export class MockController {
  constructor(private readonly mockService: MockService) {}

  @Get('health')
  getHealth() {
    return this.mockService.getHealth();
  }

  @Get('items')
  findAll(@Query('status') status?: MockItemStatus) {
    return this.mockService.findAll(status);
  }

  @Get('items/:id')
  findOne(@Param('id') id: string) {
    return this.mockService.findOne(id);
  }

  @Post('items')
  create(@Body() dto: CreateMockItemDto) {
    return this.mockService.create(dto);
  }

  @Patch('items/:id')
  update(@Param('id') id: string, @Body() dto: UpdateMockItemDto) {
    return this.mockService.update(id, dto);
  }

  @Delete('items/:id')
  remove(@Param('id') id: string) {
    return this.mockService.remove(id);
  }

  @Post('echo')
  echo(@Body() payload: Record<string, unknown>) {
    return this.mockService.echo(payload);
  }
}
