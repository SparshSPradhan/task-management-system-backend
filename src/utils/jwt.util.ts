


import jwt, { JwtPayload, SignOptions } from 'jsonwebtoken';
import { AuthUser } from '../types';

const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET as string;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;

const ACCESS_EXPIRY = process.env.JWT_ACCESS_EXPIRY || '15m';
const REFRESH_EXPIRY = process.env.JWT_REFRESH_EXPIRY || '7d';

export const generateAccessToken = (user: AuthUser): string => {
  const options: SignOptions = {
    expiresIn: ACCESS_EXPIRY as any,
  };

  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    ACCESS_SECRET,
    options
  );
};

export const generateRefreshToken = (user: AuthUser): string => {
  const options: SignOptions = {
    expiresIn: REFRESH_EXPIRY as any,
  };

  return jwt.sign(
    { id: user.id, email: user.email },
    REFRESH_SECRET,
    options
  );
};

export const verifyAccessToken = (token: string): AuthUser => {
  const decoded = jwt.verify(token, ACCESS_SECRET) as JwtPayload;

  return {
    id: decoded.id as string,
    email: decoded.email as string,
    name: decoded.name as string,
  };
};

export const verifyRefreshToken = (
  token: string
): { id: string; email: string } => {
  const decoded = jwt.verify(token, REFRESH_SECRET) as JwtPayload;

  return {
    id: decoded.id as string,
    email: decoded.email as string,
  };
};
