import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Store } from './store.entity';
import { Rating } from '../ratings/rating.entity';

@Injectable()
export class StoresService {
  constructor(
    @InjectRepository(Store) private storeRepo: Repository<Store>,
    @InjectRepository(Rating) private ratingRepo: Repository<Rating>,
  ) {}

  async findAll(filters?: { name?: string; address?: string }) {
    const qb = this.storeRepo.createQueryBuilder('store')
      .leftJoinAndSelect('store.ratings', 'ratings')
      .leftJoinAndSelect('store.owner', 'owner');
    if (filters?.name) qb.andWhere('store.name ILIKE :name', { name: `%${filters.name}%` });
    if (filters?.address) qb.andWhere('store.address ILIKE :address', { address: `%${filters.address}%` });
    const stores = await qb.getMany();
    return stores.map((store) => ({
      ...store,
      averageRating: store.ratings.length
        ? +(store.ratings.reduce((a, b) => a + b.value, 0) / store.ratings.length).toFixed(1)
        : 0,
    }));
  }

  async findOne(id: number) {
    const store = await this.storeRepo.findOne({ where: { id }, relations: ['ratings', 'ratings.user', 'owner'] });
    if (!store) throw new NotFoundException('Store not found');
    return store;
  }

  async create(dto: any) {
    const store = this.storeRepo.create(dto);
    return this.storeRepo.save(store);
  }

  async getStats() {
    const totalStores = await this.storeRepo.count();
    return { totalStores };
  }
}