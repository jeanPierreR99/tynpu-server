import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Query } from '@nestjs/common';
import { ConsultantService } from '../../application/consultant.service';
import { JwtAuthGuard } from '../../../auth/infrastructure/guards/jwt-auth.guard';
import { CreateConsultantDto } from '../dtos/create-consultant.dto';
import { Public } from 'src/modules/auth/infrastructure/decorators/public.decorator';

@Controller('consultants')
@UseGuards(JwtAuthGuard)
export class ConsultantController {
    constructor(private readonly consultantService: ConsultantService) { }

    @Public()
    @Get()
    findAll(
        @Query('page') page: string = '1',
        @Query('limit') limit: string = '10',
    ) {
        return this.consultantService.findAll(+page, +limit);
    }
    @Public()

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.consultantService.findOne(id);
    }
    @Public()

    @Post()
    create(@Body() createConsultantDto: CreateConsultantDto) {
        return this.consultantService.create(createConsultantDto);
    }
    @Public()

    @Put(':id')
    update(@Param('id') id: string, @Body() updateConsultantDto: Partial<CreateConsultantDto>) {
        return this.consultantService.update(id, updateConsultantDto);
    }
    @Public()

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.consultantService.remove(id);
    }
}
