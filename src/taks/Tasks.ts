import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
import { TaskStatus } from "./types/Tasks";

@Entity()
export class Tasks {

    @PrimaryGeneratedColumn(
        {
            type: "bigint"
        }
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
}

