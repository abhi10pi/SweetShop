"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../config/prisma"));
const bcrypt_1 = __importDefault(require("bcrypt"));
async function seed() {
    try {
        // Create admin user
        const adminPassword = await bcrypt_1.default.hash('admin123', 10);
        const admin = await prisma_1.default.user.upsert({
            where: { email: 'admin@sweetshop.com' },
            update: {},
            create: {
                email: 'admin@sweetshop.com',
                username: 'admin',
                password: adminPassword,
                role: 'ADMIN'
            }
        });
        // Create sample sweets
        const sweets = [
            {
                name: 'Chocolate Bar',
                category: 'Chocolate',
                price: 2.99,
                quantity: 50,
                description: 'Rich dark chocolate bar',
                imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300'
            },
            {
                name: 'Gummy Bears',
                category: 'Gummy',
                price: 1.99,
                quantity: 100,
                description: 'Colorful fruity gummy bears',
                imageUrl: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=300'
            },
            {
                name: 'Lollipops',
                category: 'Hard Candy',
                price: 0.99,
                quantity: 75,
                description: 'Sweet rainbow lollipops',
                imageUrl: 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?w=300'
            },
            {
                name: 'Cotton Candy',
                category: 'Spun Sugar',
                price: 3.49,
                quantity: 25,
                description: 'Fluffy pink cotton candy',
                imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300'
            },
            {
                name: 'Jelly Beans',
                category: 'Jelly',
                price: 2.49,
                quantity: 80,
                description: 'Assorted flavor jelly beans',
                imageUrl: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=300'
            }
        ];
        for (const sweet of sweets) {
            await prisma_1.default.sweet.create({
                data: sweet
            });
        }
        console.log('Database seeded successfully!');
        console.log('Admin credentials: admin@sweetshop.com / admin123');
    }
    catch (error) {
        console.error('Error seeding database:', error);
    }
    finally {
        await prisma_1.default.$disconnect();
    }
}
seed();
