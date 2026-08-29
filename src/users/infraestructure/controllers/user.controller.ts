import { CreateUser } from "@/users/application/create-user";
import { FindUserById } from "@/users/application/find-user-by-id";
import { InactiveUser } from "@/users/application/inactive-user";
import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto";

@Controller('users')
export class UserController {

    constructor(
        private readonly creator: CreateUser,
        private readonly finder: FindUserById,
        private readonly inactiver: InactiveUser
    ) {}

    @Post() 
    async create(@Body() createDto: CreateUserDto) {
        return (await this.creator.execute({
            ...createDto,
            activo: true
        })).toJson();
    }

    @Get(':id')
    async findById(@Param('id', ParseIntPipe) id: number) {
        return (await this.finder.execute(id)).toJson();
    }

    @Patch(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async inactive(@Param('id', ParseIntPipe) id: number) {
        return await this.inactiver.execute(id);
    }    
}