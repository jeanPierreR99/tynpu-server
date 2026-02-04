import { Project } from '../../domain/models/project.model';
import { ProjectEntity } from '../entities/project.entity';

export class ProjectMapper {
    static toDomain(entity: ProjectEntity & { count?: number }): Project {
        return new Project(
            entity.id,
            entity.name,
            entity.color,
            entity.description,
            entity.createdAt,
            entity.updatedAt,
            entity.count ? Number(entity.count) : 0,
        );
    }

    static toEntity(model: Project): ProjectEntity {
        const entity = new ProjectEntity();
        if (model.id) {
            entity.id = model.id;
        }
        entity.name = model.name;
        entity.color = model.color;
        entity.description = model.description;
        return entity;
    }
}
