import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Project } from './Project';
import { Repository } from 'typeorm';

@Injectable()
export class ProjectService {
    constructor(@InjectRepository(Project) private readonly projectRepository: Repository<Project>) {}

    async findAll() : Promise<Project[]> {
        return await this.projectRepository.find({
            relations: ['owner', 'members', 'members.member']
        });
    }
}
