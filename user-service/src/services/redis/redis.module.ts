import { Module } from "@nestjs/common";
import { ClientProxyFactory, Transport } from "@nestjs/microservices";

const RedisServiceProvider = {
  provide: "REDIS_SERVICE",
  useFactory: () => {
    return ClientProxyFactory.create({
      transport: Transport.REDIS,
      options: {
        host: "localhost",
        port: 6379,
      },
    });
  },
};

@Module({
  providers: [RedisServiceProvider],
  exports: [RedisServiceProvider],
})
export class RedisModule {}
