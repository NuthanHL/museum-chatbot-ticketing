import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create admin user
  const adminPassword = 'admin123';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.admin.upsert({
    where: { email: 'admin@museum.com' },
    update: {},
    create: {
      email: 'admin@museum.com',
      passwordHash,
      name: 'Museum Administrator',
    },
  });

  console.log('✅ Admin user created:', admin.email);
  console.log('   Password:', adminPassword);

  // Create ticket types
  const ticketTypes = [
    {
      slug: 'adult',
      title: 'Adult Ticket',
      description: 'For visitors aged 18 and above',
      price: 20000, // ₹200 in paise
      maxPerSlot: 50,
    },
    {
      slug: 'child',
      title: 'Child Ticket',
      description: 'For visitors aged 5-17 years',
      price: 10000, // ₹100 in paise
      maxPerSlot: 30,
    },
    {
      slug: 'student',
      title: 'Student Ticket',
      description: 'For students with valid ID',
      price: 12000, // ₹120 in paise
      maxPerSlot: 40,
    },
    {
      slug: 'senior',
      title: 'Senior Citizen Ticket',
      description: 'For visitors aged 60 and above',
      price: 10000, // ₹100 in paise
      maxPerSlot: 25,
    },
    {
      slug: 'family',
      title: 'Family Pack',
      description: 'For 2 adults and 2 children',
      price: 50000, // ₹500 in paise
      maxPerSlot: 20,
    },
  ];

  for (const ticketType of ticketTypes) {
    const created = await prisma.ticketType.upsert({
      where: { slug: ticketType.slug },
      update: {},
      create: ticketType,
    });
    console.log(`✅ Ticket type created: ${created.title} (₹${created.price / 100})`);
  }

  console.log('🎉 Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });





