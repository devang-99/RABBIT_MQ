import { Injectable, OnModuleInit } from '@nestjs/common';
import { RabbitConnection } from './rabbitmq.connection';
import { InboxService } from '../inbox/inbox.service';

@Injectable()
export class RabbitConsumer implements OnModuleInit {
  constructor(
    private conn: RabbitConnection,
    private inbox: InboxService,
  ) {}

  async onModuleInit() {
    const channel = this.conn.getChannel();
    if (!channel) return;

    const queue = 'orders_queue';

    await channel.assertQueue(queue);
    await channel.bindQueue(queue, 'direct_exchange', 'order.created');

    channel.consume(queue, async (msg) => {
      const messageId = msg.properties.messageId;

      if (await this.inbox.isProcessed(messageId)) {
        channel.ack(msg);
        return;
      }

      const data = JSON.parse(msg.content.toString());
      console.log('Received order event', data);

      await this.inbox.save(messageId, data);

      channel.ack(msg);
    });
  }
}
