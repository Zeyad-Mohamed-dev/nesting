import { Query, Resolver } from '@nestjs/graphql';
import { Project } from './Project';
import { ProjectService } from './project.service';

@Resolver(() => Project)
export class ProjectResolver {
    constructor(private readonly projectService: ProjectService) {}

    @Query(() => [Project])
    async findAll (): Promise<Project[]> {
        return await this.projectService.findAll();
    }

}
