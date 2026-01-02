import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { User } from '../generated/prisma/client';

@Injectable()
export class AppService {
  constructor(private readonly prismaService: PrismaService) {}

  async getAllUsers(): Promise<User[]>{
    const users = await this.prismaService.user.findMany();
    return users;
  }

  async createUser(){
    await this.prismaService.user.create({
      data: {
        email: 'hamada@email.com',
        firstName:'hamada',
        lastName: 'user',
        passwordHash: 'hashed-password',
      }
    })
  }
}
