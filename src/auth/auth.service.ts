import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { SignInDto, SignUpDto } from './dto';
import * as argon from "argon2";
import { RoleMap } from 'src/user/dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserRole } from 'generated/prisma/client';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService,
        private jwt: JwtService, 
        private config: ConfigService
    ){}

    async Signup(dto: SignUpDto){
        try{
            const hash = await argon.hash(dto.password);
            const role = RoleMap[dto.role]

            if(!role) throw new BadRequestException("Invalid Role");    

            const user = await this.prisma.user.create({
                data:{
                    username: dto.name,
                    email: dto.email,
                    password: hash,
                    role: role
                }, select:{
                    id: true,
                    email: true,
                    role: true
                }
            })

            const token = this.getToken(user.id, user.email, user.role);

            return token;            
        }
        catch(error){
            if (error.code === 'P2002'){
                throw new BadRequestException("User already exists")
            }
            throw error;
        }
    }

    async Signin(dto: SignInDto){
        try{
            const user = await this.prisma.user.findUnique({
                where:{
                    email: dto.email
                }, select:{
                    id: true,
                    email: true,
                    password: true,
                    role: true
                }
            })

            if (!user) throw new NotFoundException("Credentials Incorrect")

            const pwMatches = await argon.verify(user.password, dto.password)
            
            if(!pwMatches) throw new NotFoundException("Credentials Incorrect");
            
            const token = this.getToken(user.id, user.email, user.role);

            return token;
        }
        catch(error){
            if (error.code === 'P2002'){
                throw new BadRequestException("User already exists")
            }
            throw error;
        }
    }

    async getToken(userId: number, email: string, role: UserRole){
        const [at] = await Promise.all([
            this.jwt.signAsync({ 
                userId,
                email,
                role,
            }, 
            {
                secret: this.config.get('ACCESS_SECRET'),
                expiresIn: '15m'
            },
        )
        ])

        return {
            access_token: at
        }
    }
}

