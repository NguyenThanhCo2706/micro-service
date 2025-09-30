import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { UserModule } from "src/app/user/user.module";
import { ClientsModule, Transport } from "@nestjs/microservices";

@Module({
  imports: [
    UserModule,
    ClientsModule.register([
      {
        name: "REDIS_SERVICE",
        transport: Transport.REDIS,
        options: {
          host: "localhost",
          port: 6379,
        },
      },
    ]),
  ],
  controllers: [AppController],
})
export class AppModule {}
