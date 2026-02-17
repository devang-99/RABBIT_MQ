
import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { Order } from './order.entity'
import { OrdersService } from './orders.service'
import { OrdersController } from './orders.controller'
import { OrdersConsumer } from './orders.consumer'

@Module({
 imports:[TypeOrmModule.forFeature([Order])],
 providers:[OrdersService,OrdersConsumer],
 controllers:[OrdersController]
})
export class OrdersModule{}
