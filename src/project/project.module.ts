import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './Project';
import { ProjectResolver } from './project.resolver';
import { ProjectMember } from './ProjectMember';
import { ProjectService } from './project.service';

@Module({
    imports: [TypeOrmModule.forFeature([Project, ProjectMember])],
    providers: [ProjectResolver, ProjectService]
})
export class ProjectModule {}
