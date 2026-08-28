import {
  IsEmail,
  IsIn,
  IsOptional,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';
export class CreateUserDto {
  @IsString() @Length(1, 50) nombres!: string;
  @IsString() @Length(1, 50) apellidos!: string;
  @IsEmail() @MaxLength(70) correo!: string;
  @IsString() @Length(1, 64) clave!: string;
  @IsOptional() @IsIn([0, 1]) activo?: number;
}
export class UpdateUserDto {
  @IsOptional() @IsString() @Length(1, 50) nombres?: string;
  @IsOptional() @IsString() @Length(1, 50) apellidos?: string;
  @IsOptional() @IsEmail() @MaxLength(70) correo?: string;
  @IsOptional() @IsString() @Length(1, 64) clave?: string;
  @IsOptional() @IsIn([0, 1]) activo?: number;
}
