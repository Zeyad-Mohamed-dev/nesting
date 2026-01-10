import { TaskStatus } from "./types/Tasks";

export class CreateTaskDTo {
    title: string;
    body: string;
    status: TaskStatus;
}