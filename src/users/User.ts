import { Field, Int, ObjectType } from "@nestjs/graphql";
import { Exclude } from "class-transformer";
import { ProjectMember } from "src/project/ProjectMember";
import { Task } from "src/taks/Tasks";
import { Column, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
@ObjectType()
export class User {

    @PrimaryGeneratedColumn()
    @Field(() => Int)
    id: number;

    @Column({nullable: false})
    @Field()
    firstName: string;

    @Column({nullable: false})
    @Field()
    lastName: string;

    @Column({nullable: false})
    @Field()
    email: string;

    @Column({nullable: false})
    @Exclude()
    password: string;

    @OneToMany(() => Task, (task) => task.creator)
    @Field(() => [Task])
    tasks: Task[];

    @ManyToMany(() => Task, (task) => task.assignees)
    @Field(() => [Task])
    assignedTasks: Task[];

    @OneToMany(() => ProjectMember, ProjectMember => ProjectMember.member)
    @Field(() => [ProjectMember])
    projectMemberShips: ProjectMember[];    
}