import { Email } from "@/shared/object-value/email.vo";
import { User } from "../domain/user";
import { UserRepository } from "../domain/user.repository";
import { CreateUserCommand } from "./dto/user-commands";

export class CreateUser {
    constructor(private readonly userRepo: UserRepository) {} 

    async execute(createCmd: CreateUserCommand): Promise<User> {
        return await this.userRepo.save(
            new User({
                ...createCmd,
                correo: new Email(createCmd.correo)
            })
        );
    }
}