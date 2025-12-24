import { Controller, Get, Post, Patch, Put, Delete, Body, Param, Query, NotFoundException, UseGuards } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { DeleteUserDto } from './dto/delete-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
import { User } from './entities/user.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async createUser(@Body() user: CreateUserDto) {
    const newUser = await this.usersService.create(user);
    // Use plainToInstance/ClassSerializerInterceptor automatically if configured,
    // but sometimes passing plain object bypasses it if not typed as User.
    // However, returning "new User" should work if constructor handles it or assign.
    // The issue is User entity doesn't have a constructor that takes partial.
    // Let's rely on the interceptor.
    return newUser;
  }

  @UseGuards(JwtAuthGuard)
  @Delete(":id")
  async deleteUser(@Param("id") id: string) {
    await this.usersService.remove(+id);
    return `User(${id}) Deleted Successfully`;
  }

  @UseGuards(JwtAuthGuard)
  @Put(":id")
  async updateUser(@Param("id") id: string, @Body() user: UpdateUserDto) {
    return this.usersService.update(+id, user);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  async readAll() {
    return this.usersService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Get(":id")
  async readById(@Param("id") id: string): Promise<User> {
    const user = await this.usersService.findById(+id);
    if (!user) {
      throw new NotFoundException();
    }
    return user;
  }
}
