import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ScheduleModule } from "@nestjs/schedule";
import { TypeOrmModule } from "@nestjs/typeorm";
import { typeOrmConfig } from "./database/typeorm.config";
import { User } from "./users/user.entity";
import { Order } from "./orders/order.entity";
import { OutboxEvent } from "./outbox/outbox.entity";
import { InboxEvent } from "./inbox/inbox.entity";
import { OrdersController } from "./orders/orders.controller";
import { UsersService } from "./users/users.service";
import { OrdersService } from "./orders/orders.service";
import { OutboxService } from "./outbox/outbox.service";
import { InboxService } from "./inbox/inbox.service";
import { RabbitConnection } from "./rabbitmq/rabbitmq.connection";
import { RabbitPublisher } from "./rabbitmq/rabbitmq.publisher";
import { RabbitConsumer } from "./rabbitmq/rabbitmq.consumer";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),

    TypeOrmModule.forRoot(typeOrmConfig),

    TypeOrmModule.forFeature([
      User,
      Order,
      OutboxEvent,
      InboxEvent,
    ]),
  ],
  controllers: [OrdersController],
  providers: [
    UsersService,
    OrdersService,
    OutboxService,
    InboxService,
    RabbitConnection,
    RabbitPublisher,
    RabbitConsumer,
  ],
})
export class AppModule {
  constructor(private rabbit: RabbitConnection) {
    this.rabbit.connect();
  }
}
