import { Module } from '@nestjs/common';
import { MedicineLinkedListService } from './medicine-linked-list.service';
import { MedicineLinkedListController } from './medicine-linked-list.controller';

@Module({
  providers: [MedicineLinkedListService],
  controllers: [MedicineLinkedListController],
})
export class MedicineLinkedListModule {}
