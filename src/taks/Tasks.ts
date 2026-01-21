import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TaskStatus } from "./types/Tasks";
import { User } from "src/users/User";

@Entity()
export class Task {

    @PrimaryGeneratedColumn(
    )
    id: number;
    @Column({nullable: false})
    title: string;
    @Column({nullable: false})
    body: string;
    @Column({default: TaskStatus.OPEN})
    status: TaskStatus
    @CreateDateColumn()
    createdAt: Date;
    @ManyToOne(() => User, (user) => user.tasks, {nullable: false})
    creator: User;
    @ManyToMany(() => User, (user) => user.assignedTasks)
    @JoinTable({ name: 'task_assignments' })
    assignees: User[];
    
}

