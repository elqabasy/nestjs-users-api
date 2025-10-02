

import { IsNotEmpty, IsOptional } from 'class-validator';

export class User {
  @IsNotEmpty()
  id?: number;

  @IsNotEmpty()
  name: string;

  @IsNotEmpty()
  password: string;

  @IsNotEmpty()
  email: string;

  @IsOptional()
  phone?: string;
}