import { IsEmail, isEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserDto {
    
    @IsString()
    @IsNotEmpty()
    @MaxLength(18)
    @MinLength(3)
    firstName: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(18)
    @MinLength(3)
    lastName: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;
    
    @MaxLength(42)
    @MinLength(12)
    @IsNotEmpty()
    password: string;
}