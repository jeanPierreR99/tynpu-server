import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsultantEntity } from './infrastructure/entities/consultant.entity';
import { ConsultantController } from './infrastructure/controllers/consultant.controller';
import { ConsultantService } from './application/consultant.service';
import { TypeOrmConsultantRepository } from './infrastructure/adapters/typeorm-consultant.repository';
import { CONSULTANT_REPOSITORY } from './domain/repositories/consultant.repository';

@Module({
    imports: [TypeOrmModule.forFeature([ConsultantEntity])],
    controllers: [ConsultantController],
    providers: [
        ConsultantService,
        {
            provide: CONSULTANT_REPOSITORY,
            useClass: TypeOrmConsultantRepository,
        },
    ],
    exports: [ConsultantService, CONSULTANT_REPOSITORY],
})
export class ConsultantsModule { }
