import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './infraestructure/persistence/user.entity';
import { UserController } from './infraestructure/controllers/user.controller';
import { UserRepository } from './domain/user.repository';
import { TypeOrmUserRepository } from './infraestructure/persistence/typeorm-user.repository';
import { CreateUser } from './application/create-user';
import { FindUserById } from './application/find-user-by-id';
import { InactiveUser } from './application/inactive-user';

@Module({
    imports: [TypeOrmModule.forFeature([UserEntity])],
    controllers: [UserController],
    providers: [
        {
            provide: UserRepository,
            useClass: TypeOrmUserRepository
        },
        {
            provide: CreateUser,
            useFactory(repository: UserRepository) {
                return new CreateUser(repository);
            },
            inject: [UserRepository]
        },
        {
            provide: FindUserById,
            useFactory(repository: UserRepository) {
                return new FindUserById(repository);
            },
            inject: [UserRepository]
        },
        {
            provide: InactiveUser,
            useFactory(repository: UserRepository) {
                return new InactiveUser(repository);
            },
            inject: [UserRepository, FindUserById]
        }        
    ]
})
export class UsersModule {}
