import { UserRole } from '@prisma/client';
import { IsEmail, IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator"
import { Type } from "class-transformer";

export class CreateUserDto{

    @IsNotEmpty()
    @IsString()
    name: string

    @IsEmail()
    @IsNotEmpty()
    email: string

    @IsNotEmpty()
    password: string

    @Type(() => Number)
    @IsInt()
    @Min(0)
    @Max(2)
    role: number
}

export class UserResponseDto{
    id: number;
    username: string;
    email: string;
    role: string;
}

export const mapUserToDto = (user): UserResponseDto => {
    return {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
    }
} 

export const RoleMap: Record<number, UserRole> = {
    0: UserRole.DOCTOR,
    1: UserRole.PATIENT,
    2: UserRole.ADMIN
}