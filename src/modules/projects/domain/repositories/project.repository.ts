import { Project } from '../models/project.model';
import { Assignment } from '../models/assignment.model';
import { PaginationResult } from '../../../consultants/domain/repositories/pagination-result.interface';

export interface ProjectRepository {
    findAll(page: number, limit: number): Promise<PaginationResult<Project>>;
    findById(id: string): Promise<Project | null>;
    create(project: Project): Promise<Project>;
    update(id: string, project: Partial<Project>): Promise<Project>;
    delete(id: string): Promise<void>;

    // Assignment methods
    assignConsultant(assignment: Assignment): Promise<Assignment>;
    findAssignmentsByConsultant(consultantId: string): Promise<Assignment[]>;
    findAssignmentsByProject(projectId: string): Promise<Assignment[]>;
}

export const PROJECT_REPOSITORY = 'PROJECT_REPOSITORY';
