import { Module } from "@nestjs/common";
import { UserController } from "src/app/user/user.controller";
import { UserService } from "src/app/user/user.service";
import { PrismaService } from "src/services/prisma.service";
import { RedisModule } from "src/services/redis/redis.module";

@Module({
  imports: [RedisModule],
  providers: [UserService, PrismaService],
  exports: [UserService],
  controllers: [UserController],
})
export class UserModule {}
