import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity()
export class Employee {
  @PrimaryColumn()
  id: string;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  role: string;

  @Column()
  department: string;

  @Column()
  status: string;

  @Column()
  hireDate: string;
}
