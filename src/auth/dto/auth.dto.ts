import { Type } from "class-transformer";
import { IsEmail, IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator";

export class SignUpDto{

    @IsNotEmpty()
    @IsString()
    name: string

    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsNotEmpty()
    password: string

    @Type(() => Number)
    @IsInt()
    @Min(0)
    @Max(2)
    role: number
}

export class SignInDto{

    @IsNotEmpty()
    @IsEmail()
    email: string

    @IsNotEmpty()
    password: string
}