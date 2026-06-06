import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User, UserRole } from './user.entity';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  async findAll(filters?: { name?: string; email?: string; address?: string; role?: string }) {
    const qb = this.userRepo.createQueryBuilder('user');
    if (filters?.name) qb.andWhere('user.name ILIKE :name', { name: `%${filters.name}%` });
    if (filters?.email) qb.andWhere('user.email ILIKE :email', { email: `%${filters.email}%` });
    if (filters?.address) qb.andWhere('user.address ILIKE :address', { address: `%${filters.address}%` });
    if (filters?.role) qb.andWhere('user.role = :role', { role: filters.role });
    return qb.getMany();
  }

  async findOne(id: number) {
    const user = await this.userRepo.findOne({ where: { id }, relations: { stores: { ratings: true } } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async createUser(dto: any) { 
    const hashed = await bcrypt.hash(dto.password, 10);
    const user = this.userRepo.create({ ...dto, password: hashed });
    return this.userRepo.save(user);
  }

  async updatePassword(id: number, newPassword: string) {
    const hashed = await bcrypt.hash(newPassword, 10);
    await this.userRepo.update(id, { password: hashed });
    return { message: 'Password updated' };
  }

  async getStats() {
    const totalUsers = await this.userRepo.count();
    return { totalUsers };
  }
}