import { Module } from '@nestjs/common';
import { OrderController } from 'src/order/order.controller';
import { OrderService } from 'src/order/order.service';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { OrderModule } from 'src/order/order.module';

@Module({
  controllers: [OrderController],
  providers: [OrderService],
})
export class AppModule {}
