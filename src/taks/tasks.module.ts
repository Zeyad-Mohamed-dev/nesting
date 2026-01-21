import { Module } from "@nestjs/common";
import { TasksCotroller } from "./tasks.controller";
import { TaskService } from "./tasks.service";
import { Repository } from "typeorm";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Task } from "./Tasks";
import { AuthenticationModule } from "src/authentication/authentication.module";

@Module({
    imports: [TypeOrmModule.forFeature([Task]), AuthenticationModule],
    providers: [TaskService],
    controllers: [TasksCotroller]
})
export class TasksModule {

}