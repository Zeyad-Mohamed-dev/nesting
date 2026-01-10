import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { Tasks } from "./Tasks";
import { InjectRepository } from "@nestjs/typeorm";
import { ITask } from "./types/Tasks";

@Injectable()
export class TaskService {
    constructor(
        @InjectRepository(Tasks)
        private readonly repository: Repository<Tasks>) {}

    public async getAllTasks(): Promise<ITask[]> {
        const tasks = await this.repository.find();
        return tasks.map(task => ({
            title: task.title,
            body: task.body,
            status: task.status
        }))
    }

    public async getTaskById(id: number):  Promise<Tasks | null>{  
        return await this.repository.findOneBy({id: id});
    }
    
}