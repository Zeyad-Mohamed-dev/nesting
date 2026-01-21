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
    @IsEnum(TaskStatus, {
    message: 'Status must be a valid enum value (OPEN, IN_PROGRESS, or DONE)'
  }) 
    status: TaskStatus;
}

// export class UpdateTaskDto extends PickType(['status']) {}