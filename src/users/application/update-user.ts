import { NotFoundException } from "@/shared/exceptions/not-found.exception";
import { UserRepository } from "../domain/user.repository";
import { UpdateUserCommand } from "./dto/user-commands";
import { Email } from "@/shared/object-value/email.vo";

export class UpdateUser {
    constructor(private readonly userRepo: UserRepository) {}

    async execute(id:number, data: UpdateUserCommand) {
        const existingUser = await this.userRepo.findById(id);
        if ( !existingUser ) {
            throw new NotFoundException(`No se encontró el usuario con ${id}`);
        }
        
        existingUser.update({
            ...data,
            correo: (data.correo) ? new Email(data.correo) : undefined
        });
        return await this.userRepo.save(existingUser);
    }
}