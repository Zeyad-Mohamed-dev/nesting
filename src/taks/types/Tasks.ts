export enum TaskStatus {
    OPEN = "Open",
    IN_PROGRESS = "IN_PROGRESS",
    DONE = "DONE"
}

export interface ITask {
    title: string,
    body: string,
    status: TaskStatus
}