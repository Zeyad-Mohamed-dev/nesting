import { User } from "src/users/User";
import { Column, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { ProjectMember } from "./ProjectMember";
import { Field, Int, ObjectType } from "@nestjs/graphql";

@Entity()
@ObjectType()
export class Project {
    @PrimaryGeneratedColumn()
    @Field(() => Int)
    id: number;

    @Column({nullable: false})
    @Field()
    name: string;

    @OneToOne(() => User)
    @JoinColumn()
    @Field(() => User)
    owner: User;

    @OneToMany(() => ProjectMember, projectMember => projectMember.project)
    @Field(() => [ProjectMember])
    members: ProjectMember[];
}