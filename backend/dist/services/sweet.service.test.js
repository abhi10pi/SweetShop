"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sweet_service_1 = require("./sweet.service");
describe('SweetService', () => {
    let sweetService;
    beforeEach(() => {
        sweetService = new sweet_service_1.SweetService();
    });
    describe('createSweet', () => {
        it('should create a new sweet', async () => {
            const sweetData = {
                name: 'Chocolate Bar',
                category: 'Chocolate',
                price: 2.99,
                quantity: 50
            };
            const sweet = await sweetService.createSweet(sweetData);
            expect(sweet.name).toBe(sweetData.name);
            expect(sweet.category).toBe(sweetData.category);
            expect(sweet.price).toBe(sweetData.price);
            expect(sweet.quantity).toBe(sweetData.quantity);
        });
    });
    describe('getAllSweets', () => {
        it('should return all sweets', async () => {
            await sweetService.createSweet({
                name: 'Gummy Bears',
                category: 'Gummy',
                price: 1.99,
                quantity: 30
            });
            const sweets = await sweetService.getAllSweets();
            expect(sweets).toHaveLength(1);
            expect(sweets[0].name).toBe('Gummy Bears');
        });
    });
    describe('purchaseSweet', () => {
        it('should decrease quantity when purchasing', async () => {
            const sweet = await sweetService.createSweet({
                name: 'Lollipop',
                category: 'Hard Candy',
                price: 0.99,
                quantity: 10
            });
            const updatedSweet = await sweetService.purchaseSweet(sweet.id, 3);
            expect(updatedSweet.quantity).toBe(7);
        });
        it('should throw error if insufficient quantity', async () => {
            const sweet = await sweetService.createSweet({
                name: 'Lollipop',
                category: 'Hard Candy',
                price: 0.99,
                quantity: 2
            });
            await expect(sweetService.purchaseSweet(sweet.id, 5))
                .rejects.toThrow('Insufficient quantity');
        });
    });
    describe('restockSweet', () => {
        it('should increase quantity when restocking', async () => {
            const sweet = await sweetService.createSweet({
                name: 'Candy Cane',
                category: 'Hard Candy',
                price: 1.49,
                quantity: 5
            });
            const updatedSweet = await sweetService.restockSweet(sweet.id, 10);
            expect(updatedSweet.quantity).toBe(15);
        });
    });
});
