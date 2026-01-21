import { Exclude } from "class-transformer";
import { Task } from "src/taks/Tasks";
import { Column, Entity, ManyToMany, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({nullable: false})
    firstName: string;

    @Column({nullable: false})
    lastName: string;

    @Column({nullable: false})
    email: string;

    @Column({nullable: false})
    @Exclude()
    password: string;

    @OneToMany(() => Task, (task) => task.creator)
    tasks: Task[];

    @ManyToMany(() => Task, (task) => task.assignees)
    assignedTasks: Task[];
    

    
}