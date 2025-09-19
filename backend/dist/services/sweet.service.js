"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SweetService = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
class SweetService {
    async createSweet(sweetData) {
        return await prisma_1.default.sweet.create({
            data: sweetData
        });
    }
    async getAllSweets() {
        return await prisma_1.default.sweet.findMany({
            orderBy: { createdAt: 'desc' }
        });
    }
    async getSweetById(id) {
        const sweet = await prisma_1.default.sweet.findUnique({
            where: { id }
        });
        if (!sweet) {
            throw new Error('Sweet not found');
        }
        return sweet;
    }
    async updateSweet(id, updateData) {
        return await prisma_1.default.sweet.update({
            where: { id },
            data: updateData
        });
    }
    async deleteSweet(id) {
        return await prisma_1.default.sweet.delete({
            where: { id }
        });
    }
    async searchSweets(query, category, minPrice, maxPrice) {
        return await prisma_1.default.sweet.findMany({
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
    async purchaseSweet(id, quantity) {
        const sweet = await this.getSweetById(id);
        if (sweet.quantity < quantity) {
            throw new Error('Insufficient quantity');
        }
        return await prisma_1.default.sweet.update({
            where: { id },
            data: {
                quantity: sweet.quantity - quantity
            }
        });
    }
    async restockSweet(id, quantity) {
        const sweet = await this.getSweetById(id);
        return await prisma_1.default.sweet.update({
            where: { id },
            data: {
                quantity: sweet.quantity + quantity
            }
        });
    }
}
exports.SweetService = SweetService;
