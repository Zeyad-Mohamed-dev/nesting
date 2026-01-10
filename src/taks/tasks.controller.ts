import { Body, Controller, Delete, Get, HttpStatus, NotFoundException, Param, Post, Res } from "@nestjs/common";
import { TaskService } from "./tasks.service";
import { type ITask } from "./types/Tasks";
import express, { type Response} from 'express';
import { CreateTaskDTo } from "./create-task.dto";
import { DeleteResult } from "typeorm";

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
        
        const task = await this.service.getTaskById(params);   
        if(task) {
            
            return task;
        }
        return "task not found";
    }

    @Post()
    public async createTask(@Body() taskToSave: CreateTaskDTo) {
        const task = await this.service.createTask(taskToSave);
        if(task) {
            return task;
        }
    }

    @Delete()
    public async deleteAllTasks() {
        const raw: DeleteResult = await this.service.deleteAllTasks();
        if(raw.raw.length == 0) {
            return {message : "delete all rows done successfully", success: true};
        }
        return "deletion went wrong";
    }
}