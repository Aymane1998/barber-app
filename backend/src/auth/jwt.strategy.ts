/* eslint-disable @typescript-eslint/require-await */
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      // Extrait le token du header Authorization: Bearer TOKEN
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // La clé secrète pour vérifier la signature
      secretOrKey: process.env.JWT_SECRET ?? 'secret',
    });
  }

  // Cette fonction est appelée automatiquement après vérification du token
  // Elle reçoit le payload décodé et le met dans req.user
  async validate(payload: { id: number; email: string; role: string }) {
    return { id: payload.id, email: payload.email, role: payload.role };
  }
}
