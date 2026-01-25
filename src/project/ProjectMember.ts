import { Column, Entity, ManyToOne, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Project } from "./Project";
import { User } from "src/users/User";
import { ProjectRole } from "./types/ProjectRole";
import { Field, Int, ObjectType } from "@nestjs/graphql";

@Entity()
@ObjectType()
export class ProjectMember {
    @PrimaryGeneratedColumn()
    @Field(() => Int)
    id: number;

    @ManyToOne(() => Project, project => project.id)
    @Field(() => Project)
    project: Project;

    @ManyToOne(() => User, user => user.id)
    @Field(() => User)
    member: User;

    @Column({type: "enum", enum: ProjectRole, default: ProjectRole.VIEWER})
    @Field(() => ProjectRole)
    role: ProjectRole;

}