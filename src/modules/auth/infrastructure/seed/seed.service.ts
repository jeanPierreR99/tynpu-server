import { Injectable, OnApplicationBootstrap, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { UserEntity } from '../entities/user.entity';
import { ProjectEntity } from '../../../projects/infrastructure/entities/project.entity';
import { ConsultantEntity } from '../../../consultants/infrastructure/entities/consultant.entity';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
    private readonly logger = new Logger(SeedService.name);

    constructor(
        @InjectRepository(UserEntity)
        private readonly userRepository: Repository<UserEntity>,
        @InjectRepository(ProjectEntity)
        private readonly projectRepository: Repository<ProjectEntity>,
        @InjectRepository(ConsultantEntity)
        private readonly consultantRepository: Repository<ConsultantEntity>,
    ) { }

    async onApplicationBootstrap() {
        await this.seedUser();
        await this.seedProjects();
        await this.seedConsultants();
    }

    private async seedUser() {
        const userCount = await this.userRepository.count();
        if (userCount > 0) return;

        const hashedPassword = await bcrypt.hash('123456', 10);
        const user = this.userRepository.create({
            email: 'admin@example.com',
            name: 'Administrator',
            password: hashedPassword,
        });

        await this.userRepository.save(user);
        this.logger.log('Default user created: admin@example.com');
    }

    private async seedProjects() {
        const count = await this.projectRepository.count();
        if (count > 0) return;

        const colors = ['#FF5733', '#33FF57', '#3357FF', '#F333FF', '#33FFF3', '#F3FF33', '#FF33A8', '#A833FF'];
        const projects: ProjectEntity[] = [];

        for (let i = 1; i <= 15; i++) {
            projects.push(this.projectRepository.create({
                name: `Proyecto ${i}`,
                color: colors[i % colors.length],
                description: `Descripción detallada para el proyecto número ${i}. Este es un proyecto de ejemplo para pruebas.`,
            }));
        }

        await this.projectRepository.save(projects);
        this.logger.log('15 projects seeded');
    }

    private async seedConsultants() {
        const count = await this.consultantRepository.count();
        if (count > 0) return;

        const roles = ['Frontend Developer', 'Backend Developer', 'Fullstack Developer', 'Mobile Developer', 'DevOps', 'QA Engineer', 'UI/UX Designer'];
        const skillsPool = ['React', 'Node.js', 'NestJS', 'TypeScript', 'Flutter', 'Docker', 'AWS', 'PostgreSQL', 'MongoDB', 'Angular', 'Vue.js'];
        const consultants: ConsultantEntity[] = [];

        for (let i = 1; i <= 15; i++) {
            const email = `consultor${i}@example.com`;
            consultants.push(this.consultantRepository.create({
                name: `Consultor ${i}`,
                email: email,
                role: roles[i % roles.length],
                phone: `+51 9876543${String(i).padStart(2, '0')}`,
                skills: [skillsPool[i % skillsPool.length], skillsPool[(i + 1) % skillsPool.length]],
            }));
        }

        await this.consultantRepository.save(consultants);
        this.logger.log('15 consultants seeded');
    }
}
