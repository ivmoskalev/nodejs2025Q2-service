import { Exclude } from 'class-transformer';
import { User } from '../../interfaces';

export class UserEntity implements User {
  id: string;
  login: string;

  @Exclude()
  password: string;

  version: number;
  createdAt: number;
  updatedAt: number;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}
