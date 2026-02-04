import { Inject, Injectable } from '@nestjs/common';
import { CONSULTANT_REPOSITORY } from '../domain/repositories/consultant.repository';
import type { ConsultantRepository } from '../domain/repositories/consultant.repository';
import { Consultant } from '../domain/models/consultant.model';
import { PaginationResult } from '../domain/repositories/pagination-result.interface';

@Injectable()
export class ConsultantService {
    constructor(
        @Inject(CONSULTANT_REPOSITORY)
        private readonly consultantRepository: ConsultantRepository,
    ) { }

    async findAll(page: number = 1, limit: number = 10): Promise<PaginationResult<Consultant>> {
        return this.consultantRepository.findAll(page, limit);
    }

    async findOne(id: string): Promise<Consultant | null> {
        return this.consultantRepository.findById(id);
    }

    async create(consultantData: any): Promise<Consultant> {
        const consultant = new Consultant(
            null,
            consultantData.name,
            consultantData.role,
            consultantData.email,
            consultantData.phone,
            consultantData.skills,
        );
        return this.consultantRepository.create(consultant);
    }


    async update(id: string, consultantData: any): Promise<Consultant> {
        return this.consultantRepository.update(id, consultantData);
    }

    async remove(id: string): Promise<void> {
        return this.consultantRepository.delete(id);
    }
}
