import { Mapper } from "@/shared/contracts/mapper";
import { UserEntity } from "./user.entity";
import { User } from "@/users/domain/user";
import { Email } from "@/shared/object-value/email.vo";

export class UserMapper implements Mapper<User, UserEntity> {
    
    toModel(entity: UserEntity): User {
        return new User({
            ...entity,
            correo: new Email(entity.correo),
            activo: entity.activo === 1
        });
    }
    toPersistence(model: User): UserEntity {
        const json = model.toJson();
        return new UserEntity({
            ...json,
            activo: json.activo ? 1 : 0
        });
    }

}