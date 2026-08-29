import { NotFoundException } from '@/shared/exceptions/not-found.exception';
import { UserRepository } from '../domain/user.repository';
import { FindUserById } from './find-user-by-id';
export class InactiveUser {
    constructor(
        private readonly userRepo: UserRepository
    ) {}

    async execute(id:number): Promise<void> {
        const existingUser = await this.userRepo.findById(id);
        if (!existingUser) throw new NotFoundException(`No se encontró el usuario a inactivar`);
        existingUser.inactiveUser();
        this.userRepo.save(existingUser);
    }
}