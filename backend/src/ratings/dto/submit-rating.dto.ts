import { IsInt, IsNumber, Max, Min } from 'class-validator';

export class SubmitRatingDto {
  @IsNumber()
  @IsInt()
  @Min(1)
  @Max(5)
  value!: number;

  @IsNumber()
  storeId!: number;
}