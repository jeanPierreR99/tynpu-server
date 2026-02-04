import { Inject, Injectable } from '@nestjs/common';
import { PROJECT_REPOSITORY } from '../domain/repositories/project.repository';
import type { ProjectRepository } from '../domain/repositories/project.repository';
import { Project } from '../domain/models/project.model';
import { ProjectDomainService } from '../domain/services/project.service';
import { Assignment } from '../domain/models/assignment.model';
import { PaginationResult } from '../../consultants/domain/repositories/pagination-result.interface';

@Injectable()
export class ProjectService {
    private readonly domainService: ProjectDomainService;

    constructor(
        @Inject(PROJECT_REPOSITORY)
        private readonly projectRepository: ProjectRepository,
    ) {
        this.domainService = new ProjectDomainService(projectRepository);
    }

    async findAll(page: number = 1, limit: number = 10): Promise<PaginationResult<Project>> {
        return this.projectRepository.findAll(page, limit);
    }

    async findOne(id: string): Promise<Project | null> {
        return this.projectRepository.findById(id);
    }

    async create(projectData: any): Promise<Project> {
        const project = new Project(
            null,
            projectData.name,
            projectData.color,
            projectData.description,
        );
        return this.projectRepository.create(project);
    }

    async update(id: string, projectData: any): Promise<Project> {
        return this.projectRepository.update(id, projectData);
    }

    async remove(id: string): Promise<void> {
        return this.projectRepository.delete(id);
    }

    async assignConsultant(assignmentData: any): Promise<Assignment> {
        const assignment = new Assignment(
            null,
            assignmentData.consultantId,
            assignmentData.projectId,
            assignmentData.startTime,
            assignmentData.endTime,
        );
        return this.domainService.assignConsultant(assignment);
    }

    async getProjectAssignments(projectId: string): Promise<Assignment[]> {
        return this.domainService.getProjectAssignments(projectId);
    }
}
