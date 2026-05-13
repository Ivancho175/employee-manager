import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity()
export class Employee {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  role: string;
}
