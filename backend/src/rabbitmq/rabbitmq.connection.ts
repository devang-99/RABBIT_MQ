import * as amqp from 'amqplib';

export class RabbitConnection {
  private connection;
  private channel;

  async connect() {
    if (process.env.RABBITMQ_ENABLED !== 'true') return;

    try {
      this.connection = await amqp.connect(process.env.RABBITMQ_URL);
      this.channel = await this.connection.createChannel();

      await this.channel.assertExchange('direct_exchange', 'direct', { durable: true });
      await this.channel.assertExchange('fanout_exchange', 'fanout', { durable: true });
      await this.channel.assertExchange('topic_exchange', 'topic', { durable: true });

      console.log('RabbitMQ connected');
    } catch {
      console.log('RabbitMQ not available, continuing...');
    }
  }

  getChannel() {
    return this.channel;
  }
}
