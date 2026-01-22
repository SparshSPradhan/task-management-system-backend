import { Request } from 'express';
export interface AuthUser {
    id: string;
    email: string;
    name: string;
}
export interface AuthRequest extends Request {
    user?: AuthUser;
}
export interface RegisterInput {
    email: string;
    password: string;
    name: string;
}
export interface LoginInput {
    email: string;
    password: string;
}
export interface CreateTaskInput {
    title: string;
    description?: string;
    status?: 'PENDING' | 'COMPLETED';
}
export interface UpdateTaskInput {
    title?: string;
    description?: string;
    status?: 'PENDING' | 'COMPLETED';
}
export interface TaskQueryParams {
    page?: number;
    limit?: number;
    status?: 'PENDING' | 'COMPLETED';
    search?: string;
}
//# sourceMappingURL=index.d.ts.map