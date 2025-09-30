import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { OrderService } from './order.service';

@Controller()
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @MessagePattern('create_user')
  handleCreateOrder(data: any) {
    console.log('Received data:', data);
    return this.orderService.createOrder(data);
  }
}
