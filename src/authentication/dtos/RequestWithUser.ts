import { type Request } from "express";
import { SignDto } from "./sign.dto";
export interface RequestWithUser extends Request {
    user: SignDto;
}