import { CanActivate, ExecutionContext, ForbiddenException, Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { Request } from "express";
import { Observable } from "rxjs";
import { AuthenticationService } from "../authentication.service";
import { RequestWithUser } from "../dtos/RequestWithUser";

@Injectable()
export class JwtGuard implements CanActivate {
    constructor(private readonly authenticationSerivce: AuthenticationService) {}
    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<RequestWithUser>();
        let user = null;
        const authHeader = request.get("Authorization");
        if(!authHeader) throw new UnauthorizedException("No Token Provided");
        const token = authHeader.split(' ')[1];
        try {
            user = await this.authenticationSerivce.authenticateToken(token);
            // request.decodedData = user;
            request['user'] = user;
        } catch(error) {
            Logger.error(error.message);
            throw new ForbiddenException("Invalid token");
        }
        Logger.log("User with email "+ user.email + " allowed to access route");
        return true;
    }   
}