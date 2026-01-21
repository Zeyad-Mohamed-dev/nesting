import { ConflictException, Inject, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './User';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dtos/create-user-dto';

@Injectable()
export class UsersService {
    
    constructor(@InjectRepository(User) private readonly repository: Repository<User>) {}

    public async createUser(userDto: CreateUserDto): Promise<User>{
        await this.findNoneByEmailOrFail(userDto.email);
        return this.repository.save(userDto);
    }

    private async findNoneByEmailOrFail(email: string) {
        const isExist = await this.repository.findOneBy({email: email});
        if(isExist) {
            throw new ConflictException("User already exist please verify your email or sign in");
        }
    }

    public async findOneByEmail(email: string) {
        const isExist = await this.repository.findOneBy({email: email});
        if(!isExist) return null;
        return isExist;
    }
}
