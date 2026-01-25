import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { TaskStatus } from "./types/Tasks";
import { User } from "src/users/User";
import { Field, Int, ObjectType } from "@nestjs/graphql";

@Entity()
@ObjectType()
export class Task {

    @PrimaryGeneratedColumn(
    )
    @Field(() => Int)
    id: number;
    @Column({nullable: false})
    @Field()
    title: string;
    @Column({nullable: false})
    @Field()
    body: string;
    @Column({default: TaskStatus.OPEN})
    @Field(() => TaskStatus)
    status: TaskStatus
    @CreateDateColumn()
    @Field(() => Date)
    createdAt: Date;
    @ManyToOne(() => User, (user) => user.tasks, {nullable: false})
    @Field(() => User)
    creator: User;
    
    @ManyToMany(() => User, (user) => user.assignedTasks)
    @JoinTable({ name: 'task_assignments' })
    @Field(() => [User])
    assignees: User[];
    
}

