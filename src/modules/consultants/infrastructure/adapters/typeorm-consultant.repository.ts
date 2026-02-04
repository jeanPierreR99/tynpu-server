import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConsultantRepository } from '../../domain/repositories/consultant.repository';
import { Consultant } from '../../domain/models/consultant.model';
import { ConsultantEntity } from '../entities/consultant.entity';
import { ConsultantMapper } from '../mappers/consultant.mapper';
import { PaginationResult } from '../../domain/repositories/pagination-result.interface';

@Injectable()
export class TypeOrmConsultantRepository implements ConsultantRepository {
    constructor(
        @InjectRepository(ConsultantEntity)
        private readonly repository: Repository<ConsultantEntity>,
    ) { }

    async findAll(page: number, limit: number): Promise<PaginationResult<Consultant>> {
        const [entities, total] = await this.repository.findAndCount({
            skip: (page - 1) * limit,
            take: limit,
            order: { createdAt: 'DESC' } as any,
        });

        const lastPage = Math.ceil(total / limit);
        return {
            data: entities.map(ConsultantMapper.toDomain),
            meta: {
                total,
                page,
                lastPage,
                hasNextPage: page < lastPage,
            },
        };

    }

    async findById(id: string): Promise<Consultant | null> {
        const entity = await this.repository.findOneBy({ id });
        return entity ? ConsultantMapper.toDomain(entity) : null;
    }

    async create(consultant: Consultant): Promise<Consultant> {
        const entity = ConsultantMapper.toEntity(consultant);
        const saved = await this.repository.save(entity);
        return ConsultantMapper.toDomain(saved);
    }

    async update(id: string, consultant: Partial<Consultant>): Promise<Consultant> {
        await this.repository.update(id, consultant as any);
        const updated = await this.repository.findOneBy({ id });
        return ConsultantMapper.toDomain(updated!);
    }

    async delete(id: string): Promise<void> {
        await this.repository.delete(id);
    }
}
