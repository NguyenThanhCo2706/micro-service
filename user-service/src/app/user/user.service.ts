import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "src/services/prisma.service";
import { RedisService } from "src/services/redis/redis.service";

@Injectable()
export class UserService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly redisService: RedisService,
  ) {}

  findAll(dto: any) {
    return this.prismaService.user.findMany({
      where: {
        name: {
          contains: dto.name,
          mode: "insensitive",
        },
      },
    });
  }

  findOne(id: number) {
    return this.prismaService.user.findUnique({
      where: { id },
    });
  }

  create(data: Prisma.UserCreateInput) {
    this.redisService.send(data);

    return this.prismaService.user.create({
      data,
    });
  }
}
