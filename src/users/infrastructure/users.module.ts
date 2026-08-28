import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import {
  CreateUser,
  DeleteUser,
  GetUserById,
  UpdateUser,
} from '../application/user.use-cases';
import { USER_REPOSITORY } from '../domain/user.repository';
import { Usuarios } from './persistence/usuarios.entity';
import { TypeOrmUserRepository } from './persistence/typeorm-user.repository';
import { UsersController } from './users.controller';
@Module({
  imports: [TypeOrmModule.forFeature([Usuarios])],
  controllers: [UsersController],
  providers: [
    CreateUser,
    GetUserById,
    UpdateUser,
    DeleteUser,
    { provide: USER_REPOSITORY, useClass: TypeOrmUserRepository },
  ],
})
export class UsersModule {}
