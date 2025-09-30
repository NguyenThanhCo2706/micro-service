import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { UserService } from "src/app/user/user.service";

@Controller("users")
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAll(@Query() query) {
    return this.userService.findAll(query);
  }

  @Get(":id")
  getOne(@Param() params) {
    return this.userService.findOne(1);
  }

  @Post()
  create(@Body() dto) {
    return this.userService.create(dto);
  }
}
