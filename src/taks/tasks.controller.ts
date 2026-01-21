import { Body, Controller, Delete, Get, HttpException, HttpStatus, Logger, NotFoundException, Param, Patch, Post, Req, Res, UseGuards } from "@nestjs/common";
import { TaskService } from "./tasks.service";
import { TaskStatus, type ITask } from "./types/Tasks";
import express, { type Response} from 'express';
import { CreateTaskDTo } from "./types/create-task.dto";
import { DeleteResult } from "typeorm";
import { IsEnum, Validate } from "class-validator";
import { Task } from "./Tasks";
import { JwtGuard } from "src/authentication/guards/jwt.guard";
import { type RequestWithUser } from "src/authentication/dtos/RequestWithUser";

@Controller("tasks")
export class TasksCotroller {
    constructor(private readonly service: TaskService) {}

    @Get()
    public GetAllTasks() {
        return this.service.getAllTasks();
    }

    @Get(":id")
    public async findTaskById(@Param("id") params: string) {
        return this.findOneOrFail(Number(params));
    }

    @Post()
    @UseGuards(JwtGuard)
    public async createTask(@Body() taskToSave: CreateTaskDTo) {
        const task = await this.service.createTask(taskToSave);
        if(task) {
            return task;
        }
    }

    @Delete()
    public async deleteAllTasks(@Req() request: RequestWithUser) {
        const raw: DeleteResult = await this.service.deleteAllTasks();
        if(raw.raw.length === 0) {
            return {message : "delete all rows done successfully", success: true};
        }
        throw new HttpException('Bad Request', HttpStatus.BAD_REQUEST);
    }

    @Patch("/:id/status")
    public async updateTaskStatus(@Param("id") id: string ,@Body() newStatus: TaskStatus) {
        const task = await this.findOneOrFail(Number(id));
        task.status = TaskStatus.IN_PROGRESS;
        return task;
    }

    @Delete(":id")
    public async deleteTaskById(@Param("id") id: string) {
        const taskToDelete: Task = await this.findOneOrFail(Number(id));
        return this.service.deleteTask(taskToDelete);
    }

    private async findOneOrFail(id: number): Promise<Task> {
        const task = await this.service.getTaskById(id);   
        Logger.log(task, "Resource fetched")
        if(task) {
            return task;
        }
        throw new NotFoundException("Task not found for the given id");
    }
}