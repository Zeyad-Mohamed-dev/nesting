import { Logger, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {MessageFormatter} from "./messageformat.service";
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tasks } from './taks/Tasks';
import { TasksCotroller } from './taks/tasks.controller';
import { TasksModule } from './taks/tasks.module';
import { TaskService } from './taks/tasks.service';
import { Repository } from 'typeorm';
// import { Logger } from './Logger.service';

@Module({
  imports: [TasksModule, TypeOrmModule.forRoot({
    type: "mysql",
    host: 'localhost',
    port: 3306,
    username: "root",
    password: "1234",
    database: "nestdb",
    entities: [Tasks],
    synchronize: true
  })],
  controllers: [AppController],
  providers: [AppService, MessageFormatter, Logger]
})
export class AppModule {}
