import { Body, Controller, Post } from "@nestjs/common";
import { OrdersService } from "./orders.service";

@Controller('orders')
export class OrdersController {
  constructor(private service: OrdersService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body.product, body.amount);
  }
}
