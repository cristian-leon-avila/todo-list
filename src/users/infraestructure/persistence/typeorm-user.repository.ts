import { UserRepository } from "@/users/domain/user.repository";
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserEntity } from "./user.entity";
import { Repository, Entity } from 'typeorm';
import { User } from "@/users/domain/user";
import { UserMapper } from "./user.mapper";

@Injectable()
export class TypeOrmUserRepository implements UserRepository {
    constructor(
        @InjectRepository(UserEntity)
        private readonly typeOrm: Repository<UserEntity>
    ) {}
    async save(user: User): Promise<User> {
        const mapper = new UserMapper();
        const entity = mapper.toPersistence(user);
        return mapper.toModel(
            await this.typeOrm.save(entity)
        );
    }
    async findById(id: number): Promise<User | null> {
        const entity = await this.typeOrm.findOneBy({id});
        if ( !entity ) return null;
        const mapper = new UserMapper();
        return mapper.toModel(entity);
    }

    
}