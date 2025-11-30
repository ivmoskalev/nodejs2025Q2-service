import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdatePasswordDto } from './dto/update-password.dto';
import { InMemoryDbService } from '../database/database.service';
import { User } from '../interfaces';
import { randomUUID } from 'crypto';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(private readonly db: InMemoryDbService) {}

  create(createUserDto: CreateUserDto): UserEntity {
    const now = Date.now();
    const newUser: User = {
      id: randomUUID(),
      login: createUserDto.login,
      password: createUserDto.password,
      version: 1,
      createdAt: now,
      updatedAt: now,
    };
    this.db.users.set(newUser.id, newUser);
    return new UserEntity(newUser);
  }

  findAll(): UserEntity[] {
    return Array.from(this.db.users.values()).map(
      (user) => new UserEntity(user),
    );
  }

  findOne(id: string): UserEntity {
    const user = this.db.users.get(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return new UserEntity(user);
  }

  update(id: string, updatePasswordDto: UpdatePasswordDto): UserEntity {
    const user = this.db.users.get(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    if (user.password !== updatePasswordDto.oldPassword) {
      throw new ForbiddenException('Wrong old password');
    }

    const updatedUser: User = {
      ...user,
      password: updatePasswordDto.newPassword,
      version: user.version + 1,
      updatedAt: Date.now(),
    };

    this.db.users.set(id, updatedUser);
    return new UserEntity(updatedUser);
  }

  remove(id: string): void {
    const user = this.db.users.get(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    this.db.users.delete(id);
  }
}
