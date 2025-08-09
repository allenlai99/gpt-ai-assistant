import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'demo@example.com';
  const passwordHash = await bcrypt.hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, passwordHash, name: 'Demo Agent', phone: '0900-000-000' }
  });

  await prisma.client.createMany({
    data: [
      { name: 'Alice Chen', email: 'alice@example.com', phone: '0911-111-111', ownerId: user.id },
      { name: 'Bob Lin', email: 'bob@example.com', phone: '0922-222-222', ownerId: user.id }
    ]
  });

  await prisma.property.create({
    data: {
      ownerId: user.id,
      title: '市中心三房電梯華廈',
      address: '台北市信義區市府路45號',
      city: '台北市',
      price: 23800000,
      areaSqm: 86.5,
      bedrooms: 3,
      bathrooms: 2,
      status: 'ACTIVE'
    }
  });

  await prisma.landParcel.create({
    data: {
      ownerId: user.id,
      title: '新北林口工業用地',
      address: '新北市林口區文化一路二段',
      city: '新北市',
      price: 56000000,
      areaSqm: 1200,
      zoning: '工業區',
      status: 'ACTIVE'
    }
  });

  console.log('Seed completed. Demo account: demo@example.com / password123');
}

main().finally(async () => {
  await prisma.$disconnect();
});