import { RegisterInput, LoginInput } from '../types';
export declare class AuthService {
    register(input: RegisterInput): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
            createdAt: Date;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    login(input: LoginInput): Promise<{
        user: {
            id: string;
            email: string;
            name: string;
        };
        accessToken: string;
        refreshToken: string;
    }>;
    refreshToken(token: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<void>;
}
//# sourceMappingURL=auth.service.d.ts.map