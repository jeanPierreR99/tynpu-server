import { Consultant } from '../../domain/models/consultant.model';
import { ConsultantEntity } from '../entities/consultant.entity';

export class ConsultantMapper {
    static toDomain(entity: ConsultantEntity): Consultant {
        return new Consultant(
            entity.id,
            entity.name,
            entity.role,
            entity.email,
            entity.phone,
            entity.skills,
            entity.createdAt,
            entity.updatedAt,
        );
    }

    static toEntity(model: Consultant): ConsultantEntity {
        const entity = new ConsultantEntity();
        if (model.id) {
            entity.id = model.id;
        }
        entity.name = model.name;
        entity.role = model.role;
        entity.email = model.email;
        entity.phone = model.phone;
        entity.skills = model.skills;
        return entity;
    }
}

