import { Controller, Get, Post, Patch, Put, Delete, Body, Param, Query, } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { DeleteUserDto } from './dto/delete-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { plainToInstance } from 'class-transformer'

import { User } from './dto/base-user.dto';

/*
  Design
    * create  : POST    => name, email, phone, password
    * delete  : DELETE  => id
    * update  : PUT     => id[readonly], name, email, phone, password
    - edit    : PATCH   => id[readonly], name, email, phone, password
    * readall : GET     => limit
    - readid  : GET     => param[id]
*/


@Controller("users")
export class UsersController {
  // @Get()
  // base(): any {
  //   return "route: <i>/users</i>"
  // }


  // create a new user
  @Post()
  async createUser(@Body() user: CreateUserDto) {
    return `User(${user.name}) Created Successfully`
  }


  // delete an exist user
  @Delete()
  async deleteUser(@Body() user: DeleteUserDto) {
    return `User(${user.id}) Deleted Successfully`
  }


  // update an exist user
  @Put(":id")
  async updateUser(@Param("id") id, @Body() user: UpdateUserDto) {

    return `User(${id}, ${user.name}, ${user.password}, ${user.email}, ${user.phone}) Updated Successfully`
  }

  // read all users
  @Get()
  async readAll(@Query("limit") limit: number) {
    // print list of users

    return {
      request: { path: "/users", params: limit },
      data: [
        plainToInstance(User, {
          id: "1",
          name: "mahros",
          email: "mahros.elqabasy@gmail.com",
          password: "password",
          phone: "+201015888272"
        }),
        plainToInstance(User, {
          id: "2",
          name: "ahmed",
          email: "ahmed.elqabasy@gmail.com",
          password: "password",
          phone: "+201015888272"
        }),
      ].slice(0, limit || 10)
    }
  }


  // read by user id
  @Get(":id")
  async readById(@Param("id") id): Promise<User> {
    return plainToInstance(User, {
      id: id,
      name: "mahros",
      email: "mahros.elqabasy@gmail.com",
      phone: "+201015888272",
      password: "password",
    });

  }

}
