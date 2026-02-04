import { IsDateString, IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateAssignmentDto {
    @IsNotEmpty()
    @IsString()
    consultantId: string;

    @IsNotEmpty()
    @IsString()
    projectId: string;

    @IsNotEmpty()
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: 'startTime must be in HH:mm format' })
    startTime: string;

    @IsNotEmpty()
    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: 'endTime must be in HH:mm format' })
    endTime: string;
}
