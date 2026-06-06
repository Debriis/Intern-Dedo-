import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Rating } from '../ratings/rating.entity';

@Entity('stores')
export class Store {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 60 })
  name!: string;

  @Column({ nullable: true })
  email!: string;

  @Column({ length: 400 })
  address!: string;

  @Column({ nullable: true })
  ownerId!: number;

  @ManyToOne(() => User, (user) => user.stores, { nullable: true })
  @JoinColumn({ name: 'ownerId' })
  owner!: User;

  @OneToMany(() => Rating, (rating) => rating.store)
  ratings!: Rating[];

  @CreateDateColumn()
  createdAt!: Date;
}