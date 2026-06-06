import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rating } from './rating.entity';
import { SubmitRatingDto } from './dto/submit-rating.dto';

@Injectable()
export class RatingsService {
  constructor(@InjectRepository(Rating) private ratingRepo: Repository<Rating>) {}

  async submit(userId: number, dto: SubmitRatingDto) {
    if (dto.value < 1 || dto.value > 5)
      throw new BadRequestException('Rating must be between 1 and 5');

    const existing = await this.ratingRepo.findOne({
      where: { user: { id: userId }, store: { id: dto.storeId } },
    });

    if (existing) {
      existing.value = dto.value;
      return this.ratingRepo.save(existing);
    }

    const rating = this.ratingRepo.create({
      value: dto.value,
      user: { id: userId } as any,
      store: { id: dto.storeId } as any,
    });
    return this.ratingRepo.save(rating);
  }

  async getByStore(storeId: number) {
    return this.ratingRepo.find({
      where: { store: { id: storeId } },
      relations: { user: true },
    });
  }
  async getOwnerRatings(ownerId: number) {
  return this.ratingRepo
    .createQueryBuilder('rating')
    .leftJoinAndSelect('rating.user', 'user')
    .leftJoinAndSelect('rating.store', 'store')
    .leftJoinAndSelect('store.owner', 'owner')
    .where('owner.id = :ownerId', { ownerId })
    .getMany();
}

  async getStats() {
    const total = await this.ratingRepo.count();
    return { totalRatings: total };
  }
}