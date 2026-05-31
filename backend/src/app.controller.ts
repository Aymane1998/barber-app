/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { JwtGuard } from './auth/jwt/jwt.guard';

@Controller()
export class AppController {
  @Get('profile')
  @UseGuards(JwtGuard)
  getProfile(@Request() req) {
    return req.user;
  }
}
