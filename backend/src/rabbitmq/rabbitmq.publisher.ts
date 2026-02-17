import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { OutboxService } from '../outbox/outbox.service';
import { RabbitConnection } from './rabbitmq.connection';

@Injectable()
export class RabbitPublisher {
  constructor(
    private outbox: OutboxService,
    private conn: RabbitConnection,
  ) {}

  @Cron('*/5 * * * * *')
  async publish() {
    const channel = this.conn.getChannel();
    if (!channel) return;

    const events = await this.outbox.getUnprocessed();

    for (const e of events) {
      channel.publish(
        e.exchange,
        e.routingKey,
        Buffer.from(JSON.stringify(e.payload)),
        { messageId: String(e.id) }
      );

      await this.outbox.markProcessed(e.id);
    }
  }
}
