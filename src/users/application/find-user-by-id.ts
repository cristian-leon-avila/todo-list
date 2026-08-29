import { NotFoundException } from "@/shared/exceptions/not-found.exception";
import { User } from "../domain/user";
import { UserRepository } from "../domain/user.repository";

export class FindUserById {

    constructor(private readonly userRepo: UserRepository) {}

    async execute(id:number): Promise<User> {
        const existingUser = await this.userRepo.findById(id);
        if ( !existingUser ) {
            throw new NotFoundException(`El usuario con id ${id} no existe`);
        }
        return existingUser;
    }
}