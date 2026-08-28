import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { User } from '../domain/user';
import { USER_REPOSITORY } from '../domain/user.repository';
import type { UserRepository } from '../domain/user.repository';
import { CreateUserDto, UpdateUserDto } from './user.dto';
@Injectable()
export class CreateUser {
  constructor(@Inject(USER_REPOSITORY) private readonly repo: UserRepository) {}
  execute(input: CreateUserDto) {
    return this.repo.create(
      new User({
        ...input,
        correo: input.correo.toLowerCase(),
        activo: input.activo ?? 1,
      }),
    );
  }
}
@Injectable()
export class GetUserById {
  constructor(@Inject(USER_REPOSITORY) private readonly repo: UserRepository) {}
  async execute(id: number) {
    const user = await this.repo.findById(id);
    if (!user) throw new NotFoundException(`El usuario ${id} no existe`);
    return user;
  }
}
@Injectable()
export class UpdateUser {
  constructor(@Inject(USER_REPOSITORY) private readonly repo: UserRepository) {}
  async execute(id: number, input: UpdateUserDto) {
    const user = await this.repo.findById(id);
    if (!user) throw new NotFoundException(`El usuario ${id} no existe`);
    const changes = { ...input };
    if (changes.correo) changes.correo = changes.correo.toLowerCase();
    user.update(changes);
    return this.repo.update(user);
  }
}
@Injectable()
export class DeleteUser {
  constructor(@Inject(USER_REPOSITORY) private readonly repo: UserRepository) {}
  async execute(id: number) {
    if (!(await this.repo.findById(id)))
      throw new NotFoundException(`El usuario ${id} no existe`);
    await this.repo.delete(id);
  }
}
