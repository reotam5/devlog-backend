import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { passportJwtSecret } from 'jwks-rsa';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { AuthService } from './auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    super({
      secretOrKeyProvider: passportJwtSecret({
        cache: true,
        rateLimit: true,
        jwksRequestsPerMinute: 5,
        jwksUri: `https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`,
      }),
      passReqToCallback: true,
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      audience: process.env.AUTH0_AUDIENCE,
      issuer: `https://${process.env.AUTH0_DOMAIN}/`,
      algorithms: ['RS256'],
    });
  }

  async validate(req: Request, payload: { sub: string;[key: string]: any }) {
    console.log('Validating user with sub:', payload?.sub);
    if (!payload) {
      console.error('No payload in JWT');
      throw new UnauthorizedException('Invalid token');
    }

    let localUser = await this.authService.getUser(payload.sub);
    if (!localUser) {
      console.log('Local user not found, creating one for sub:', payload.sub);
      const token = req.headers.authorization?.split(' ')[1];
      const res = await fetch(`https://${process.env.AUTH0_DOMAIN}/userinfo`, { headers: { Authorization: `Bearer ${token}` } });
      const userInfo = (await res.json()) as {
        sub: string;
        name: string;
        email: string;
        picture: string;
      };

      localUser = await this.authService.createUser({
        id: userInfo.sub,
        name: userInfo.name,
        email: userInfo.email,
        picture: userInfo.picture,
      });
    }

    return {
      localUser: localUser,
      ...payload,
    };
  }
}
