import { IsEmail, IsString, Length, Matches, MaxLength, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { UserRole } from '../user.entity';

export class CreateUserDto {
  @IsString()
  @Length(3, 60, { message: 'Name must be between 20 and 60 characters' })
  name!: string;

  @IsEmail({}, { message: 'Invalid email' })
  email!: string;

  @MaxLength(400)
  @IsString()
  address!: string;

  @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()\-={}|,.<>?]).{8,16}$/, {
    message: 'Password must be 8-16 chars, include one uppercase and one special character',
  })
  password!: string;

  @IsEnum(UserRole)
  role!: UserRole;

  @IsOptional()
  @IsNumber()
  storeId?: number;
}