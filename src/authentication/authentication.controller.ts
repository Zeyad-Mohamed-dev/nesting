import { Body, Controller, HttpException, Post, UseInterceptors } from '@nestjs/common';
import { CreateUserDto } from 'src/users/dtos/create-user-dto';
import { UsersService } from 'src/users/users.service';
import { AuthenticationService } from './authentication.service';
import { plainToInstance } from 'class-transformer';
import { UserDto } from 'src/users/dtos/user-dto';
import { TransformInterceptor } from 'src/interceptors/global-interceptor';
import { User } from 'src/users/User';
import { LoginDto } from './dtos/login.dto';
// import bcry from "bcrypt"

@UseInterceptors(TransformInterceptor)
@Controller('authentication')
export class AuthenticationController {
    // constructor()
    constructor(private readonly userService: UsersService, private readonly service: AuthenticationService) {};

    @Post("/register")
    public async register(@Body() createdDto: CreateUserDto) {
        const hashedPassword = await this.service.hashPassword(createdDto.password);
        createdDto.password = hashedPassword;
        const createdUser: User = await this.userService.createUser(createdDto);
        return createdUser;
    }

    @Post("/login")
    public async login(@Body() loginDto: LoginDto) {
        const jwtToken = await this.service.validateUser(loginDto);
        if(!jwtToken) throw new HttpException("Invalid creditials", 401);
        return {jwtToken};
    }


}
