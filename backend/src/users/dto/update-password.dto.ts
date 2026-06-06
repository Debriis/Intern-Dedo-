import { Matches } from 'class-validator';

export class UpdatePasswordDto {
  @Matches(/^(?=.*[A-Z])(?=.*[!@#$%^&*()\-={}|,.<>?]).{8,16}$/, {
    message: 'Password must be 8-16 chars, include one uppercase and one special character',
  })
  newPassword!: string;
}