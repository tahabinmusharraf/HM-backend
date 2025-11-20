import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class Middleware implements NestMiddleware {
  constructor(
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async use(req: any, res: any, next: () => void) {
    try {
      const authHeader = req.headers['authorization'];

      if (!authHeader) {
        throw new UnauthorizedException('Token missing');
      }

      const token = authHeader.split(' ')[1]; // Bearer TOKEN

      if (!token) {
        throw new UnauthorizedException('Invalid Authorization header');
      }

      const secret = this.config.get('ACCESS_SECRET');

      const decoded = await this.jwt.verifyAsync(token, {
        secret,
      });

      // Attach user payload to request
      req.user = decoded;

      next();
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}
