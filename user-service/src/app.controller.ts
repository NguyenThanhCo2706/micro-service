import { _ } from "@faker-js/faker/dist/airline-CLphikKp";
import { Controller, Get, Inject } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";

@Controller()
export class AppController {
  constructor(@Inject("REDIS_SERVICE") private readonly client: ClientProxy) {}

  @Get("")
  getHello(): string {
    this.client.emit("create_user", { id: 123 });
    return "Hello World!";
  }
}
