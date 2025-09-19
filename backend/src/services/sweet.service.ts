import prisma from '../config/prisma';
import { CreateSweetDto, UpdateSweetDto } from '../types';

export class SweetService {
  async createSweet(sweetData: CreateSweetDto) {
    return await prisma.sweet.create({
      data: sweetData
    });
  }

  async getAllSweets() {
    return await prisma.sweet.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  async getSweetById(id: string) {
    const sweet = await prisma.sweet.findUnique({
      where: { id }
    });

    if (!sweet) {
      throw new Error('Sweet not found');
    }

    return sweet;
  }

  async updateSweet(id: string, updateData: UpdateSweetDto) {
    return await prisma.sweet.update({
      where: { id },
      data: updateData
    });
  }

  async deleteSweet(id: string) {
    return await prisma.sweet.delete({
      where: { id }
    });
  }

  async searchSweets(query: string, category?: string, minPrice?: number, maxPrice?: number) {
    return await prisma.sweet.findMany({
      where: {
        AND: [
          query ? {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { category: { contains: query, mode: 'insensitive' } }
            ]
          } : {},
          category ? { category: { equals: category, mode: 'insensitive' } } : {},
          minPrice ? { price: { gte: minPrice } } : {},
          maxPrice ? { price: { lte: maxPrice } } : {}
        ]
      }
    });
  }

  async purchaseSweet(id: string, quantity: number) {
    const sweet = await this.getSweetById(id);

    if (sweet.quantity < quantity) {
      throw new Error('Insufficient quantity');
    }

    return await prisma.sweet.update({
      where: { id },
      data: {
        quantity: sweet.quantity - quantity
      }
    });
  }

  async restockSweet(id: string, quantity: number) {
    const sweet = await this.getSweetById(id);

    return await prisma.sweet.update({
      where: { id },
      data: {
        quantity: sweet.quantity + quantity
      }
    });
  }
}