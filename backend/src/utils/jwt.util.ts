import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { UserPayload } from '../types/auth.types';

export const generateAccessToken = (payload: UserPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: '1h',
  });
};

export const generateRefreshToken = (payload: UserPayload): string => {
  return jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: '7d',
  });
};

export const verifyAccessToken = (token: string): UserPayload => {
  return jwt.verify(token, env.JWT_SECRET) as UserPayload;
};

export const verifyRefreshToken = (token: string): UserPayload => {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as UserPayload;
};
