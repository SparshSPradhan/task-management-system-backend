import { AuthUser } from '../types';
export declare const generateAccessToken: (user: AuthUser) => string;
export declare const generateRefreshToken: (user: AuthUser) => string;
export declare const verifyAccessToken: (token: string) => AuthUser;
export declare const verifyRefreshToken: (token: string) => {
    id: string;
    email: string;
};
//# sourceMappingURL=jwt.util.d.ts.map