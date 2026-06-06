import { IsEmail, IsString, Length, Matches, MaxLength } from 'class-validator';

export class RegisterDto {
  @IsString()
  @Length(3, 60, { message: 'Name must be between 20 and 60 characters' })
  name!: string;

  @IsEmail({}, { message: 'Invalid email' })
  email!: string;

  @MaxLength(400, { message: 'Address must be at most 400 characters' })
  @IsString()
  address!: string;

  @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()\-={}|,.<>?]).{8,16}$/, {
    message: 'Password must be 8-16 chars, include one uppercase and one special character',
  })
  password!: string;
}