import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from '../../application/auth.service';
import { Public } from '../decorators/public.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Public()
    @Post('register')
    register(@Body() body: any) {
        return this.authService.register(body.username, body.password);
    }

    @Public()
    @Post('login')
    login(@Body() body: any) {
        return this.authService.login(body.email, body.password);
    }
}
