import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import type { Medicine } from '@prisma/client';

// Node structure for linked list
class Node {
  data: Medicine;
  next: Node | null = null;
  constructor(data: Medicine) {
    this.data = data;
  }
}

@Injectable()
export class MedicineLinkedListService {
  private head: Node | null = null;

  constructor(private prisma: PrismaService) {}

  // Initialize linked list from DB
  async init() {
    const meds = await this.prisma.medicine.findMany({
      orderBy: { createdAt: 'asc' },
    });

    this.head = null;
    let current: Node | null = null;

    for (const med of meds) {
      const node = new Node(med);
      if (!this.head) {
        this.head = node;
        current = node;
      } else {
        if(current != null)
        {current.next = node;
        current = node;}
      }
    }
  }

  // Add medicine by id (to end of list)
  async add(medId: number): Promise<Medicine | null> {
    const med = await this.prisma.medicine.findUnique({ where: { id: medId } });
    if (!med) return null;

    const node = new Node(med);
    if (!this.head) {
      this.head = node;
    } else {
      let current = this.head;
      while (current.next) current = current.next;
      current.next = node;
    }

    return med;
  }

  // Traverse linked list
  traverse(): Medicine[] {
    const result: Medicine[] = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }

  // Delete medicine by id
  delete(medId: number): boolean {
    if (!this.head) return false;

    if (this.head.data.id === medId) {
      this.head = this.head.next;
      return true;
    }

    let current = this.head;
    while (current.next && current.next.data.id !== medId) {
      current = current.next;
    }

    if (current.next && current.next.data.id === medId) {
      current.next = current.next.next;
      return true;
    }

    return false;
  }
}
