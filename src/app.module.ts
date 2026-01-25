import { Logger, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {MessageFormatter} from "./messageformat.service";
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from './taks/Tasks';
import { TasksCotroller } from './taks/tasks.controller';
import { TasksModule } from './taks/tasks.module';
import { TaskService } from './taks/tasks.service';
import { Repository } from 'typeorm';
import { ConfigModule } from '@nestjs/config';
// import { Logger } from './Logger.service';
import { AuthenticationModule } from './authentication/authentication.module';
import { UsersModule } from './users/users.module';
import { User } from './users/User';
import { ProjectModule } from './project/project.module';
import { Project } from './project/Project';
import { ProjectMember } from './project/ProjectMember';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

@Module({
  imports: [
    
    ConfigModule.forRoot({
      isGlobal: true
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      playground: true,
      debug: true,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql')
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
    entities: [Task, User, Project, ProjectMember],
    ssl: {
        rejectUnauthorized: false, 
      },
    synchronize: Boolean(process.env.DB_SYNCHRONIZE)
    }),
    AuthenticationModule,
    TasksModule,
    UsersModule,
    ProjectModule],
  
  controllers: [AppController],
  providers: [AppService, MessageFormatter, Logger]
})
export class AppModule {}
