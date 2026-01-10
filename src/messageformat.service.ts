import { Injectable } from "@nestjs/common";

export class MessageFormatter {
    public format(message: string) {
        return `[${new Date().toISOString()}] ${message}`;
    }
}