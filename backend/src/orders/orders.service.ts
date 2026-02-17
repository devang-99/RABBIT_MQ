import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Order } from "./order.entity";
import { Repository } from "typeorm";
import { OutboxService } from "../outbox/outbox.service";

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private repo: Repository<Order>,
    private outbox: OutboxService,
  ) {}

  async create(product: string, amount: number) {
    const order = await this.repo.save({ product, amount });

    // DIRECT
    await this.outbox.add(
      'direct_exchange',
      'order.created',
      order,
    );

    // FANOUT broadcast
    await this.outbox.add(
      'fanout_exchange',
      '',
      order,
    );

    // TOPIC
    await this.outbox.add(
      'topic_exchange',
      'order.created.india',
      order,
    );

    return order;
  }
}
