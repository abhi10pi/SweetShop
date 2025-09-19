import { CreateUserDto, LoginDto } from '../types';
export declare class AuthService {
    register(userData: CreateUserDto): Promise<{
        id: string;
        email: string;
        username: string;
        password: string;
        role: import("../generated/prisma").$Enums.Role;
        createdAt: Date;
        updatedAt: Date;
    }>;
    login(loginData: LoginDto): Promise<{
        user: {
            id: string;
            email: string;
            username: string;
            role: import("../generated/prisma").$Enums.Role;
        };
        token: string;
    }>;
}
