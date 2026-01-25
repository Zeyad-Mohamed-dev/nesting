import { ObjectType, registerEnumType } from "@nestjs/graphql";

export enum TaskStatus {
    OPEN = "OPEN",
    IN_PROGRESS = "IN_PROGRESS",
    DONE = "DONE"
}

registerEnumType(TaskStatus, {
    name: "TaskStatus"
})

export interface ITask {
    title: string,
    body: string,
    status: TaskStatus
}