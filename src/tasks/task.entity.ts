import 
{
    Entity,
    Column,
    PrimaryGeneratedColumn,
    CreateDateColumn,
    UpdateDateColumn
}
from 'typeorm'

@Entity()
export class Task{

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    status: String;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

}