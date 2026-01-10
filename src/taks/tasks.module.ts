import { Module } from "@nestjs/common";
import { TasksCotroller } from "./tasks.controller";
import { TaskService } from "./tasks.service";
import { Repository } from "typeorm";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Tasks } from "./Tasks";

@Module({
    imports: [TypeOrmModule.forFeature([Tasks])],
    providers: [TaskService],
    controllers: [TasksCotroller]
})
export class TasksModule {

}