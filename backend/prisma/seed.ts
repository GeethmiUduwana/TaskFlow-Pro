import { PrismaClient, Priority, Status } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  const adminEmail = 'admin@test.com';
  const plainPassword = '123456';
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  const adminUser = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {
      name: 'System Admin',
      password: hashedPassword,
    },
    create: {
      name: 'System Admin',
      email: adminEmail,
      password: hashedPassword,
    },
  });

  console.log(`Seeded default admin user: ${adminUser.email}`);

  // Seed initial tasks if none exist
  const existingTasksCount = await prisma.task.count({
    where: { userId: adminUser.id },
  });

  if (existingTasksCount === 0) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    await prisma.task.createMany({
      data: [
        {
          title: 'Design Database Schema',
          description: 'Define Prisma models and relationships for User and Task entities.',
          priority: Priority.HIGH,
          status: Status.COMPLETED,
          dueDate: yesterday,
          userId: adminUser.id,
        },
        {
          title: 'Implement JWT Authentication Middleware',
          description: 'Secure API endpoints with access and refresh tokens validation.',
          priority: Priority.HIGH,
          status: Status.IN_PROGRESS,
          dueDate: tomorrow,
          userId: adminUser.id,
        },
        {
          title: 'Build React Dashboard Analytics',
          description: 'Display interactive summary cards for total, pending, in-progress, and overdue tasks.',
          priority: Priority.MEDIUM,
          status: Status.PENDING,
          dueDate: nextWeek,
          userId: adminUser.id,
        },
        {
          title: 'Write Unit Tests for Service Layer',
          description: 'Add Jest unit tests covering core business logic and validators.',
          priority: Priority.LOW,
          status: Status.PENDING,
          dueDate: nextWeek,
          userId: adminUser.id,
        },
      ],
    });

    console.log('Seeded sample tasks for admin user.');
  }

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
