import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { InboxEvent } from "./inbox.entity";
import { Repository } from "typeorm";

@Injectable()
export class InboxService {
  constructor(
    @InjectRepository(InboxEvent)
    private repo: Repository<InboxEvent>,
  ) {}

  async isProcessed(id: string) {
    return !!(await this.repo.findOne({ where: { messageId: id } }));
  }

  save(id: string, payload: any) {
    return this.repo.save({ messageId: id, payload });
  }
}
