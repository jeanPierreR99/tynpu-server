import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { ProjectService } from '../../application/project.service';
import { JwtAuthGuard } from '../../../auth/infrastructure/guards/jwt-auth.guard';
import { CreateProjectDto } from '../dtos/create-project.dto';
import { CreateAssignmentDto } from '../dtos/create-assignment.dto';
import { Public } from 'src/modules/auth/infrastructure/decorators/public.decorator';

@Controller('projects')
@UseGuards(JwtAuthGuard)
export class ProjectController {
    constructor(private readonly projectService: ProjectService) { }

    @Public()
    @Get()
    findAll(
        @Query('page') page: string = '1',
        @Query('limit') limit: string = '10',
    ) {
        return this.projectService.findAll(+page, +limit);
    }

    @Public()
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.projectService.findOne(id);
    }

    @Public()
    @Post()
    create(@Body() createProjectDto: CreateProjectDto) {
        return this.projectService.create(createProjectDto);
    }

    @Public()
    @Put(':id')
    update(@Param('id') id: string, @Body() updateProjectDto: Partial<CreateProjectDto>) {
        return this.projectService.update(id, updateProjectDto);
    }

    @Public()
    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.projectService.remove(id);
    }

    @Public()
    @Post('assignments')
    assignConsultant(@Body() assignmentData: CreateAssignmentDto) {
        return this.projectService.assignConsultant(assignmentData);
    }

    @Public()
    @Get(':id/assignments')
    getProjectAssignments(@Param('id') id: string) {
        return this.projectService.getProjectAssignments(id);
    }
}
