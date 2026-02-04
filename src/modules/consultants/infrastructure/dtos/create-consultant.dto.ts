import { IsArray, IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateConsultantDto {
    @IsNotEmpty()
    @IsString()
    name: string;

    @IsNotEmpty()
    @IsString()
    role: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @IsString()
    phone: string;

    @IsNotEmpty()
    @IsArray()
    @IsString({ each: true })
    skills: string[];
}

