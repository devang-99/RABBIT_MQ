
import { Controller } from '@nestjs/common'
import { EventPattern, Payload, Ctx, RmqContext } from '@nestjs/microservices'

@Controller()
export class OrdersConsumer{

 @EventPattern('order.created')
 handle(@Payload() data:any,@Ctx() ctx:RmqContext){
  const ch=ctx.getChannelRef()
  const msg=ctx.getMessage()

  try{
   console.log('processing',data)
   ch.ack(msg)
  }catch(e){
   ch.nack(msg,false,false)
  }
 }
}
