import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/infrastructure/users.module';
import { Usuarios } from './users/infrastructure/persistence/usuarios.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      username: 'dba',
      password: '48*S_%6!iKp-%w||tQC',
      database: 'todo_list',
      port: 3306,
      host: '10.2.98.5',
      synchronize: false,
      entities: [Usuarios],
    }),
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
