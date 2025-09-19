import prisma from '../config/prisma';

global.beforeAll = global.beforeAll || (() => {});
global.afterAll = global.afterAll || (() => {});
global.beforeEach = global.beforeEach || (() => {});

beforeAll(async () => {
  // Connect to test database
});

afterAll(async () => {
  await prisma.$disconnect();
});

beforeEach(async () => {
  // Clean up database before each test
  try {
    await prisma.sweet.deleteMany();
    await prisma.user.deleteMany();
  } catch (error) {
    console.log('Database cleanup error:', error);
  }
});