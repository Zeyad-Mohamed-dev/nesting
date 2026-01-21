import { Module } from '@nestjs/common';
import { AuthenticationController } from './authentication.controller';
import { UsersService } from 'src/users/users.service';
import { UsersModule } from 'src/users/users.module';
import { AuthenticationService } from './authentication.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthGuard } from '@nestjs/passport';
import { JwtGuard } from './guards/jwt.guard';

@Module({
  imports: 
  [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async(configService: ConfigService) => ({
        secret: configService.get<string>("SECRET"),
        signOptions: {
          expiresIn: "1h"
        }
      })
    }),
    UsersModule,
  ],
  controllers: [AuthenticationController],
  providers: [AuthenticationService, JwtGuard],
  exports: [AuthenticationService, JwtGuard]
})
export class AuthenticationModule {}
