import { Inject, Injectable } from "@nestjs/common";
import { ClientProxy } from "@nestjs/microservices";

@Injectable()
export class RedisService {
  constructor(@Inject("REDIS_SERVICE") private readonly client: ClientProxy) {}

  send(data: any) {
    return this.client.send("create_user", data);
  }
}
