import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { ConsultantEntity } from '../../../../modules/consultants/infrastructure/entities/consultant.entity';
import { ProjectEntity } from './project.entity';

@Entity('assignments')
export class AssignmentEntity {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ name: 'consultant_id' })
    consultantId: string;

    @Column({ name: 'project_id' })
    projectId: string;

    @Column({ type: 'time' })
    startTime: string;

    @Column({ type: 'time' })
    endTime: string;

    @CreateDateColumn()
    createdAt: Date;

    @ManyToOne(() => ConsultantEntity)
    @JoinColumn({ name: 'consultant_id' })
    consultant: ConsultantEntity;

    @ManyToOne(() => ProjectEntity)
    @JoinColumn({ name: 'project_id' })
    project: ProjectEntity;
}
