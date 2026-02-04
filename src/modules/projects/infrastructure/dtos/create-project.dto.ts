import { IsDateString, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateProjectDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    color: string;

    @IsOptional()
    @IsString()
    description: string;
}
