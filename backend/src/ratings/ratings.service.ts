import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './rating.entity';

@Injectable()
export class RatingsService {
  constructor(@InjectRepository(Rating) private ratingRepo: Repository<Rating>) {}

  async submitOrUpdate(userId: number, storeId: number, value: number) {
    let rating = await this.ratingRepo.findOne({ where: { user: { id: userId }, store: { id: storeId } } });
    if (rating) {
      rating.value = value;
    } else {
      rating = this.ratingRepo.create({ user: { id: userId }, store: { id: storeId }, value });
    }
    return this.ratingRepo.save(rating);
  }

  async getByStore(storeId: number) {
    return this.ratingRepo.find({ where: { store: { id: storeId } }, relations: ['user'] });
  }

  async getStats() {
    const totalRatings = await this.ratingRepo.count();
    return { totalRatings };
  }
}