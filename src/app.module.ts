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
import { ConfigModule } from '@nestjs/config';
// import { Logger } from './Logger.service';

@Module({
  imports: [
    TasksModule,
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRoot({
    type: "mysql",
    extra: {
      connectionLimit: 2
    },
    url: process.env.DB_URL,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [Tasks],
    ssl: {
        rejectUnauthorized: false, 
      },
  synchronize: Boolean(process.env.DB_SYNCHRONIZE)
  })],
  
  controllers: [AppController],
  providers: [AppService, MessageFormatter, Logger]
})
export class AppModule {}
