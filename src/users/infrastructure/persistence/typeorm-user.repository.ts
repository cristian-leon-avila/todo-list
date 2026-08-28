import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import { User } from '../../domain/user';
import { UserRepository } from '../../domain/user.repository';
import { Usuarios } from './usuarios.entity';
@Injectable()
export class TypeOrmUserRepository implements UserRepository {
  constructor(
    @InjectRepository(Usuarios) private readonly repo: Repository<Usuarios>,
  ) {}
  create(user: User) {
    return this.save(user);
  }
  async findById(id: number) {
    const row = await this.repo.findOneBy({ id });
    return row ? new User({ ...row }) : null;
  }
  update(user: User) {
    return this.save(user);
  }
  async delete(id: number) {
    await this.repo.delete(id);
  }
  private async save(user: User) {
    try {
      const row = this.repo.create({
        id: user.id,
        nombres: user.nombres,
        apellidos: user.apellidos,
        correo: user.correo,
        clave: user.clave,
        activo: user.activo,
        fechaRegistro: user.fechaRegistro,
        fechaModificacion: user.fechaModificacion,
      });
      return new User({ ...(await this.repo.save(row)) });
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error.driverError as { code?: string }).code === 'ER_DUP_ENTRY'
      )
        throw new ConflictException('Ya existe un usuario con ese correo');
      throw error;
    }
  }
}
