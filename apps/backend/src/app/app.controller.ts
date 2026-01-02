import { Controller, Get, Post } from '@nestjs/common';
import { User } from '../generated/prisma/client';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  async getAllUsers(): Promise<User[]> {
    return await this.appService.getAllUsers();
  }

  @Post()
  async createUser(){
    return await this.appService.createUser();
  }
}
