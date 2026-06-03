import { Controller, Post, Get, Param, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RatingsService } from './ratings.service';

@Controller('ratings')
@UseGuards(AuthGuard('jwt'))
export class RatingsController {
  constructor(private ratingsService: RatingsService) {}

  @Post('store/:storeId')
  submit(@Param('storeId') storeId: string, @Body('value') value: number, @Request() req: any) {
    return this.ratingsService.submitOrUpdate(req.user.id, +storeId, value);
  }

  @Get('store/:storeId')
  getByStore(@Param('storeId') storeId: string) {
    return this.ratingsService.getByStore(+storeId);
  }

  @Get('stats')
  getStats() {
    return this.ratingsService.getStats();
  }
}