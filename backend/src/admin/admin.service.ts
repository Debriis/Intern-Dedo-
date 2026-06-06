import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/user.entity';
import { Store } from '../stores/store.entity';
import { Rating } from '../ratings/rating.entity';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { CreateStoreDto } from '../stores/dto/create-store.dto';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Store) private storeRepo: Repository<Store>,
    @InjectRepository(Rating) private ratingRepo: Repository<Rating>,
  ) {}

  async getDashboardStats() {
    const [totalUsers, totalStores, totalRatings] = await Promise.all([
      this.userRepo.count(),
      this.storeRepo.count(),
      this.ratingRepo.count(),
    ]);
    return { totalUsers, totalStores, totalRatings };
  }

  async createUser(dto: CreateUserDto) {
    const exists = await this.userRepo.findOne({ where: { email: dto.email } });
    if (exists) throw new ConflictException('Email already registered');
    const hashed = await bcrypt.hash(dto.password, 10);
    const user = this.userRepo.create({ ...dto, password: hashed });
    return this.userRepo.save(user);
  }

  async createStore(dto: CreateStoreDto) {
    const store = this.storeRepo.create(dto);
    return this.storeRepo.save(store);
  }

  async getAllUsers(filters?: { name?: string; email?: string; address?: string; role?: string }) {
    const qb = this.userRepo.createQueryBuilder('user');
    if (filters?.name) qb.andWhere('user.name ILIKE :name', { name: `%${filters.name}%` });
    if (filters?.email) qb.andWhere('user.email ILIKE :email', { email: `%${filters.email}%` });
    if (filters?.address) qb.andWhere('user.address ILIKE :address', { address: `%${filters.address}%` });
    if (filters?.role) qb.andWhere('user.role = :role', { role: filters.role });
    return qb.select(['user.id', 'user.name', 'user.email', 'user.address', 'user.role']).getMany();
  }

  async getAllStores() {
    const stores = await this.storeRepo
      .createQueryBuilder('store')
      .leftJoinAndSelect('store.ratings', 'rating')
      .getMany();

    return stores.map((store) => {
      const ratings = store.ratings ?? [];
      const avg =
        ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length
          : null;
      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating: avg ? parseFloat(avg.toFixed(2)) : null,
      };
    });
  }
}