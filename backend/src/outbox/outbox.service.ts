import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { OutboxEvent } from "./outbox.entity";
import { Repository } from "typeorm";

@Injectable()
export class OutboxService {
  constructor(
    @InjectRepository(OutboxEvent)
    private repo: Repository<OutboxEvent>,
  ) {}

  add(exchange: string, routingKey: string, payload: any) {
    return this.repo.save({ exchange, routingKey, payload });
  }

  getUnprocessed() {
    return this.repo.find({ where: { processed: false } });
  }

  markProcessed(id: number) {
    return this.repo.update(id, { processed: true });
  }
}
