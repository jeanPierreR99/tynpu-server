import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectEntity } from './infrastructure/entities/project.entity';
import { AssignmentEntity } from './infrastructure/entities/assignment.entity';
import { ProjectController } from './infrastructure/controllers/project.controller';
import { ProjectService } from './application/project.service';
import { TypeOrmProjectRepository } from './infrastructure/adapters/typeorm-project.repository';
import { PROJECT_REPOSITORY } from './domain/repositories/project.repository';

@Module({
    imports: [TypeOrmModule.forFeature([ProjectEntity, AssignmentEntity])],
    controllers: [ProjectController],
    providers: [
        ProjectService,
        {
            provide: PROJECT_REPOSITORY,
            useClass: TypeOrmProjectRepository,
        },
    ],
    exports: [ProjectService],
})
export class ProjectsModule { }
