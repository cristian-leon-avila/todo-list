import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateUserDto, UpdateUserDto } from '../application/user.dto';
import {
  CreateUser,
  DeleteUser,
  GetUserById,
  UpdateUser,
} from '../application/user.use-cases';
import { User } from '../domain/user';
const present = (u: User) => ({
  id: u.id,
  nombres: u.nombres,
  apellidos: u.apellidos,
  correo: u.correo,
  activo: u.activo,
  fechaRegistro: u.fechaRegistro,
  fechaModificacion: u.fechaModificacion,
});
@Controller('users')
export class UsersController {
  constructor(
    private readonly creator: CreateUser,
    private readonly getter: GetUserById,
    private readonly updater: UpdateUser,
    private readonly remover: DeleteUser,
  ) {}
  @Post() async create(@Body() body: CreateUserDto) {
    return present(await this.creator.execute(body));
  }
  @Get(':id') async find(@Param('id', ParseIntPipe) id: number) {
    return present(await this.getter.execute(id));
  }
  @Patch(':id') async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() body: UpdateUserDto,
  ) {
    return present(await this.updater.execute(id, body));
  }
  @Delete(':id') @HttpCode(HttpStatus.NO_CONTENT) delete(
    @Param('id', ParseIntPipe) id: number,
  ) {
    return this.remover.execute(id);
  }
}
