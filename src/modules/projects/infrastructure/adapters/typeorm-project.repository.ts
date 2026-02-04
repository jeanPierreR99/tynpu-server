import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectRepository } from '../../domain/repositories/project.repository';
import { Project } from '../../domain/models/project.model';
import { Assignment } from '../../domain/models/assignment.model';
import { ProjectEntity } from '../entities/project.entity';
import { AssignmentEntity } from '../entities/assignment.entity';
import { ProjectMapper } from '../mappers/project.mapper';
import { AssignmentMapper } from '../mappers/assignment.mapper';
import { PaginationResult } from '../../../consultants/domain/repositories/pagination-result.interface';

@Injectable()
export class TypeOrmProjectRepository implements ProjectRepository {
    constructor(
        @InjectRepository(ProjectEntity)
        private readonly projectRepository: Repository<ProjectEntity>,
        @InjectRepository(AssignmentEntity)
        private readonly assignmentRepository: Repository<AssignmentEntity>,
    ) { }

    async findAll(page: number, limit: number): Promise<PaginationResult<Project>> {
        const queryBuilder = this.projectRepository.createQueryBuilder('project')
            .loadRelationCountAndMap('project.count', 'project.assignments')
            .orderBy('project.createdAt', 'DESC')
            .skip((page - 1) * limit)
            .take(limit);

        const [entities, total] = await Promise.all([
            queryBuilder.getMany(),
            queryBuilder.getCount()
        ]);

        const projects = entities.map((entity) => {
            return ProjectMapper.toDomain(entity as any);
        });

        const lastPage = Math.ceil(total / limit);
        return {
            data: projects,
            meta: {
                total,
                page,
                lastPage,
                hasNextPage: page < lastPage,
            },
        };
    }

    async findById(id: string): Promise<Project | null> {
        const entity = await this.projectRepository.findOneBy({ id });
        return entity ? ProjectMapper.toDomain(entity) : null;
    }

    async create(project: Project): Promise<Project> {
        const entity = ProjectMapper.toEntity(project);
        const saved = await this.projectRepository.save(entity);
        return ProjectMapper.toDomain(saved);
    }

    async update(id: string, project: Partial<Project>): Promise<Project> {
        await this.projectRepository.update(id, project as any);
        const updated = await this.projectRepository.findOneBy({ id });
        return ProjectMapper.toDomain(updated!);
    }

    async delete(id: string): Promise<void> {
        await this.projectRepository.delete(id);
    }

    async assignConsultant(assignment: Assignment): Promise<Assignment> {
        const entity = AssignmentMapper.toEntity(assignment);
        const saved = await this.assignmentRepository.save(entity);
        return AssignmentMapper.toDomain(saved);
    }

    async findAssignmentsByConsultant(consultantId: string): Promise<Assignment[]> {
        const entities = await this.assignmentRepository.find({
            where: { consultantId },
        });
        return entities.map(AssignmentMapper.toDomain);
    }

    async findAssignmentsByProject(projectId: string): Promise<Assignment[]> {
        const entities = await this.assignmentRepository.find({
            where: { projectId },
            relations: ['consultant'],
        });
        return entities.map(AssignmentMapper.toDomain);
    }
}
