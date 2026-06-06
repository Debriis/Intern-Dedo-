import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';
import { UserRole } from './users/user.entity';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  await usersService.createUser({
    name: 'System Administrator User',
    email: 'admin@store.com',
    password: 'Admin@123',
    address: '123 Admin Street, Admin City',
    role: UserRole.ADMIN,
  });

  console.log('Admin created: admin@store.com / Admin@123');
  await app.close();
}

seed();