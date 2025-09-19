export interface CreateUserDto {
    email: string;
    username: string;
    password: string;
}
export interface LoginDto {
    email: string;
    password: string;
}
export interface CreateSweetDto {
    name: string;
    category: string;
    price: number;
    quantity: number;
    description?: string;
    imageUrl?: string;
}
export interface UpdateSweetDto {
    name?: string;
    category?: string;
    price?: number;
    quantity?: number;
    description?: string;
    imageUrl?: string;
}
export interface AuthUser {
    id: string;
    email: string;
    username: string;
    role: 'USER' | 'ADMIN';
}
