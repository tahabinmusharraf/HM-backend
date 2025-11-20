import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto, mapUserToDto, RoleMap } from './dto';
import * as argon from 'argon2';

@Injectable()
export class UserService {
    constructor(private prisma: PrismaService){}

    async createUser(dto: CreateUserDto){
        try{
            const hash = await argon.hash(dto.password);
            const role = RoleMap[dto.role]

            if(!role) throw new BadRequestException("Invalid Role");    

            await this.prisma.user.create({
                data:{
                    username: dto.name,
                    email: dto.email,
                    password: hash,
                    role: role
                }
            })

            return "user created";
        }
        catch(error){
            if (error.code === 'P2002'){
                throw new BadRequestException("User already exists")
            }
            throw error;
        }
    }

    async getUser(userId: number){
        const user = await this.prisma.user.findUnique({
            where:{
                id: userId
            }
        })

        if (!user) throw new NotFoundException("User not found")

        const response = mapUserToDto(user);

        return response;
    }

}
