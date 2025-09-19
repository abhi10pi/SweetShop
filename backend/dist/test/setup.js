"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../config/prisma"));
global.beforeAll = global.beforeAll || (() => { });
global.afterAll = global.afterAll || (() => { });
global.beforeEach = global.beforeEach || (() => { });
beforeAll(async () => {
    // Connect to test database
});
afterAll(async () => {
    await prisma_1.default.$disconnect();
});
beforeEach(async () => {
    // Clean up database before each test
    try {
        await prisma_1.default.sweet.deleteMany();
        await prisma_1.default.user.deleteMany();
    }
    catch (error) {
        console.log('Database cleanup error:', error);
    }
});
