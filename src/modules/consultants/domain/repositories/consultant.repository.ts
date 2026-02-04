import { Consultant } from '../models/consultant.model';
import { PaginationResult } from './pagination-result.interface';

export interface ConsultantRepository {
    findAll(page: number, limit: number): Promise<PaginationResult<Consultant>>;
    findById(id: string): Promise<Consultant | null>;
    create(consultant: Consultant): Promise<Consultant>;
    update(id: string, consultant: Partial<Consultant>): Promise<Consultant>;
    delete(id: string): Promise<void>;
}

export const CONSULTANT_REPOSITORY = 'CONSULTANT_REPOSITORY';
