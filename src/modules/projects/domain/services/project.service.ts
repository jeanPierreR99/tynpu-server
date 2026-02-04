import { ProjectRepository } from '../repositories/project.repository';
import { Assignment } from '../models/assignment.model';
import { ConflictException } from '@nestjs/common';

export class ProjectDomainService {
    constructor(private readonly projectRepository: ProjectRepository) { }

    async assignConsultant(assignment: Assignment): Promise<Assignment> {
        const existingAssignments = await this.projectRepository.findAssignmentsByConsultant(
            assignment.consultantId
        );

        for (const existing of existingAssignments) {
            // Rule 1: Cannot be registered in the same project again
            if (existing.projectId === assignment.projectId) {
                throw new ConflictException(
                    `Consultant is already assigned to this project.`,
                );
            }

            // Rule 2: Cannot be registered in another project with overlapping schedule
            if (this.isOverlapping(assignment, existing)) {
                throw new ConflictException(
                    `Consultant is already assigned to another project between ${existing.startTime} and ${existing.endTime}.`,
                );
            }
        }

        return this.projectRepository.assignConsultant(assignment);
    }

    private isOverlapping(newAssign: Assignment, existing: Assignment): boolean {
        const newStart = this.timeToMinutes(newAssign.startTime);
        const newEnd = this.timeToMinutes(newAssign.endTime);
        const existingStart = this.timeToMinutes(existing.startTime);
        const existingEnd = this.timeToMinutes(existing.endTime);

        return newStart < existingEnd && existingStart < newEnd;
    }

    private timeToMinutes(time: string): number {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    }

    async getProjectAssignments(projectId: string): Promise<Assignment[]> {
        return this.projectRepository.findAssignmentsByProject(projectId);
    }
}
