import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto, SignUpDto } from './dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService){}

    @Post('signup')
    Signup(@Body() dto: SignUpDto){
        return this.authService.Signup(dto);
    }

    @Post('signin')
    Signin(@Body() dto: SignInDto){
        return this.authService.Signin(dto);
    }
}
