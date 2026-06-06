import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './store.entity';
import { CreateStoreDto } from './dto/create-store.dto';

@Injectable()
export class StoresService {
  constructor(@InjectRepository(Store) private storeRepo: Repository<Store>) {}

  async findAll(userId?: number, filters?: { name?: string; address?: string }) {
    const qb = this.storeRepo
      .createQueryBuilder('store')
      .leftJoinAndSelect('store.ratings', 'rating')
      .leftJoinAndSelect('store.owner', 'owner');

    if (filters?.name)
      qb.andWhere('store.name ILIKE :name', { name: `%${filters.name}%` });
    if (filters?.address)
      qb.andWhere('store.address ILIKE :address', { address: `%${filters.address}%` });

    const stores = await qb.getMany();

    return stores.map((store) => {
      const ratings = store.ratings ?? [];
      const avg =
        ratings.length > 0
          ? ratings.reduce((sum, r) => sum + r.value, 0) / ratings.length
          : null;
      const userRating = userId
        ? (ratings.find((r) => (r.user as any)?.id === userId || (r as any).userId === userId) ?? null)
        : null;

      return {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        averageRating: avg ? parseFloat(avg.toFixed(2)) : null,
        userRating: userRating ? userRating.value : null,
      };
    });
  }

  async findOne(id: number) {
    const store = await this.storeRepo.findOne({
      where: { id },
      relations: { ratings: { user: true }, owner: true },
    });
    if (!store) throw new NotFoundException('Store not found');
    return store;
  }

  async create(dto: CreateStoreDto) {
    const store = this.storeRepo.create(dto);
    return this.storeRepo.save(store);
  }

  async getStats() {
    const total = await this.storeRepo.count();
    return { totalStores: total };
  }
}