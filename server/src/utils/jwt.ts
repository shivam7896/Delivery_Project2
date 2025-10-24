import jwt, { SignOptions, Secret } from 'jsonwebtoken';
import { env } from '../config/env';

export interface JwtPayload {
  userId: string;
  role: 'customer' | 'admin' | 'courier';
}

export function signJwt(payload: JwtPayload, expiresInSeconds: number = 60 * 60 * 24 * 7): string {
  const options: SignOptions = { expiresIn: expiresInSeconds };
  return jwt.sign(payload, env.JWT_SECRET as Secret, options);
}

export function verifyJwt(token: string): JwtPayload {
  return jwt.verify(token, env.JWT_SECRET as Secret) as JwtPayload;
}
