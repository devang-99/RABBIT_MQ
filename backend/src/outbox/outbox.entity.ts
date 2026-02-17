import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class OutboxEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  exchange: string;

  @Column()
  routingKey: string;

  @Column('jsonb')
  payload: any;

  @Column({ default: false })
  processed: boolean;
}
