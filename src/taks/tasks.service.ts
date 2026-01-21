import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { Task } from "./Tasks";
import { InjectRepository } from "@nestjs/typeorm";
import { ITask } from "./types/Tasks";
import { error } from "console";
import { CreateTaskDTo } from "./types/create-task.dto";

@Injectable()
export class TaskService {
    constructor(
        @InjectRepository(Task)
        private readonly repository: Repository<Task>) {}

    public async getAllTasks() {
        const tasks = await this.repository.find();
        console.log(tasks);
        return tasks;
    }

    public async getTaskById(id: number):  Promise<Task | null>{  
        return this.repository.findOneBy({id: id});
    }

    public async createTask(task:CreateTaskDTo): Promise<Task> {
        return await this.repository.save(task);
    }

    public deleteAllTasks(){
        return this.repository.deleteAll();
    }

    public async deleteTask(task: Task): Promise<ITask> {
        return await this.repository.remove(task);
    }
    
}