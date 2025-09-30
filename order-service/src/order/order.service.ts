import { Injectable } from '@nestjs/common';

@Injectable()
export class OrderService {
  createOrder(data: any) {
    console.log(data);
    return {
      message: 'Order created!',
    };
  }
}
