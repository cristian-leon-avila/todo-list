import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateUserDto {
    
    @IsString()
    @IsNotEmpty()
    nombres!: string;

    @IsString()
    @IsNotEmpty()    
    apellidos!: string;

    @IsEmail()
    @IsNotEmpty()
    correo!: string;

    @IsString()
    @IsNotEmpty()
    clave!: string;
}