import { IsEnum, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";
import { TaskStatus } from "./Tasks";

export class CreateTaskDTo {
    @IsNotEmpty()
    @IsString()
    @MinLength(6)
    @MaxLength(32)
    title: string;

    @IsNotEmpty()
    @IsString()
    body: string;
    
    @IsNotEmpty()
    @IsEnum(TaskStatus)
    status: TaskStatus;
}