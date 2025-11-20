import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/user.dto';
import { UserRole } from '@prisma/client';
import { GetCurrentUserId, Roles } from 'src/common/decorators';
import { RoleGuard } from 'src/common/guards/role.guard';

@Controller('user')
export class UserController {
    constructor(private userService: UserService){}

    @Roles(UserRole.ADMIN)
    @UseGuards(RoleGuard)
    @Post('create')
    createUser(@Body() dto: CreateUserDto){
        return this.userService.createUser(dto);
    }
    
    @Roles(UserRole.DOCTOR, UserRole.ADMIN, UserRole.PATIENT)
    @UseGuards(RoleGuard)
    @Get('getme')
    getMe(@GetCurrentUserId() userId: number){
        return this.userService.getUser(userId);
    }
}
