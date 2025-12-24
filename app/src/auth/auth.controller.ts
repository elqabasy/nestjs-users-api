
import { Controller, Post, UseGuards, Request, Body, UnauthorizedException, Get, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private authService: AuthService,
    private usersService: UsersService,
  ) {}

  @Post('register')
  async register(@Body() user: CreateUserDto) {
    return this.usersService.create(user);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    const user = await this.authService.validateUser(loginDto.email, loginDto.password);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    if (user.isTwoFactorAuthenticationEnabled) {
      if (!loginDto.code) {
        throw new UnauthorizedException('2FA code required');
      }

      const isCodeValid = this.authService.isTwoFactorAuthenticationCodeValid(
        loginDto.code,
        user,
      );

      if (!isCodeValid) {
        throw new UnauthorizedException('Wrong 2FA code');
      }

      return this.authService.loginWith2fa(user);
    }

    return this.authService.login(user);
  }

  @UseGuards(JwtAuthGuard)
  @Post('2fa/generate')
  async register2fa(@Request() req) {
    const { otpauthUrl } = await this.authService.generateTwoFactorAuthenticationSecret(
      req.user,
    );

    // In a real app we might stream the image, but here returning the Data URL is fine
    return this.authService.generateQrCodeDataURL(otpauthUrl);
  }

  @UseGuards(JwtAuthGuard)
  @Post('2fa/turn-on')
  async turnOn2fa(@Request() req, @Body() body: { code: string }) {
    const isCodeValid = this.authService.isTwoFactorAuthenticationCodeValid(
      body.code,
      req.user,
    );
    if (!isCodeValid) {
      throw new UnauthorizedException('Wrong authentication code');
    }
    await this.usersService.turnOnTwoFactorAuthentication(req.user.id);
    return { success: true };
  }
}
