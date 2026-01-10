import { Injectable } from "@nestjs/common";
import { MessageFormatter } from "./messageformat.service";

@Injectable()
export class Logger {
    constructor(private readonly messageFormatter: MessageFormatter) {}
    public log(message: string):void {
        console.log(this.messageFormatter.format(message));
    }
}