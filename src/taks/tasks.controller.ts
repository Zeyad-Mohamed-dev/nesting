import { Controller, Get, Param } from "@nestjs/common";
import { TaskService } from "./tasks.service";
import { Tasks } from "./Tasks";
import { ITask } from "./types/Tasks";

@Controller("tasks")
export class TasksCotroller {
    constructor(private readonly service: TaskService) {}

    @Get()
    public GetAllTasks(): Promise<ITask[]> {
        return this.service.getAllTasks();
    }

    @Get(":id")
    public async findTaskById(@Param("id") params: any) {
        // const idNum = Number(id);
        console.log(await this.service.getTaskById(params)); 
        return await this.service.getTaskById(params);
        
    }
}