import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class InboxEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  messageId: string;

  @Column('jsonb')
  payload: any;
}
