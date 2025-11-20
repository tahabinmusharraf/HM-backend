import { Controller, Get, Post, Delete, Param } from '@nestjs/common';
import { MedicineLinkedListService } from './medicine-linked-list.service';

@Controller('medicine-linkedlist')
export class MedicineLinkedListController {
  constructor(private readonly medService: MedicineLinkedListService) {}

  // Initialize linked list from DB
  @Get('init')
  async init() {
    await this.medService.init();
    return { message: 'Linked list initialized from DB' };
  }

  // Add medicine to list
  @Post('add/:id')
  async add(@Param('id') id: string) {
    const med = await this.medService.add(Number(id));
    if (!med) return { message: 'Medicine not found' };
    return { message: 'Medicine added to linked list', medicine: med };
  }

  // Get all medicines in linked list order
  @Get()
  getAll() {
    return this.medService.traverse();
  }

  // Delete medicine from linked list
  @Delete(':id')
  delete(@Param('id') id: string) {
    const success = this.medService.delete(Number(id));
    return { success, message: success ? 'Deleted' : 'Not found' };
  }
}
