import { Injectable } from '@nestjs/common';
import * as bcrypt from "bcrypt";
import { LoginDto } from './dtos/login.dto';
import { UsersService } from 'src/users/users.service';
import { User } from 'src/users/User';
import { JwtService } from '@nestjs/jwt';
import { SignDto } from './dtos/sign.dto';
@Injectable()
export class AuthenticationService {
    constructor(private readonly userService: UsersService, private readonly jwtSerivce: JwtService) {}
    
    async hashPassword(password: string): Promise<string> {
        return bcrypt.hash(password, 10);
    }

    async validateUser(loginDto: LoginDto) {
        const user: User | null = await this.userService.findOneByEmail(loginDto.email);
        if(!user) return null;
        const isValidPassword = await this.compareHashedPassword(loginDto.password, user.password);
        if(isValidPassword) {
            const {password, ...findUser} = user;
            return this.jwtSerivce.sign(findUser);
        } else return null;
    }

    private async compareHashedPassword(password: string, userPassword: string): Promise<boolean> {
        return bcrypt.compare(password, userPassword);
    }

    authenticateToken(token: string): Promise<any | null>{
        return this.jwtSerivce.verify(token, {
            secret: process.env.SECRET
        });
    }
}
