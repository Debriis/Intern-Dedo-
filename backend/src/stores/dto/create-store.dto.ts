import { IsEmail, IsOptional, IsString, IsNumber, Length, MaxLength } from 'class-validator';

export class CreateStoreDto {
  @IsString()
  @Length(3, 60, { message: 'Name must be between 20 and 60 characters' })
  name!: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsString()
  @MaxLength(400)
  address!: string;

  @IsOptional()
  @IsNumber()
  ownerId?: number;
}