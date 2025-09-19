import bcrypt from 'bcrypt';
import { PrismaClient } from './generated/prisma';

const prisma = new PrismaClient();

async function main() {
  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@sweetshop.com' },
    update: {},
    create: {
      email: 'admin@sweetshop.com',
      username: 'admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  // Create sample sweets
  const sweets = [
    {
      name: 'Chocolate Cake',
      category: 'Cakes',
      price: 25.99,
      quantity: 10,
      description: 'Rich chocolate cake with cream frosting',
    },
    {
      name: 'Strawberry Cupcake',
      category: 'Cupcakes',
      price: 4.99,
      quantity: 20,
      description: 'Fresh strawberry cupcake with vanilla frosting',
    },
    {
      name: 'Vanilla Ice Cream',
      category: 'Ice Cream',
      price: 8.99,
      quantity: 15,
      description: 'Creamy vanilla ice cream',
    },
  ];

  for (const sweet of sweets) {
    const existing = await prisma.sweet.findFirst({
      where: { name: sweet.name }
    });
    
    if (!existing) {
      await prisma.sweet.create({
        data: sweet,
      });
    }
  }

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });