import { Assignment } from '../../domain/models/assignment.model';
import { AssignmentEntity } from '../entities/assignment.entity';

export class AssignmentMapper {
    static toDomain(entity: AssignmentEntity): Assignment {
        return new Assignment(
            entity.id,
            entity.consultantId,
            entity.projectId,
            entity.startTime,
            entity.endTime,
            entity.createdAt,
            entity.consultant,
        );
    }

    static toEntity(model: Assignment): AssignmentEntity {
        const entity = new AssignmentEntity();
        if (model.id) {
            entity.id = model.id;
        }
        entity.consultantId = model.consultantId;
        entity.projectId = model.projectId;
        entity.startTime = model.startTime;
        entity.endTime = model.endTime;
        return entity;
    }
}
