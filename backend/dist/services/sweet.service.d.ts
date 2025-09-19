import { CreateSweetDto, UpdateSweetDto } from '../types';
export declare class SweetService {
    createSweet(sweetData: CreateSweetDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        price: number;
        quantity: number;
        description: string | null;
        imageUrl: string | null;
    }>;
    getAllSweets(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        price: number;
        quantity: number;
        description: string | null;
        imageUrl: string | null;
    }[]>;
    getSweetById(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        price: number;
        quantity: number;
        description: string | null;
        imageUrl: string | null;
    }>;
    updateSweet(id: string, updateData: UpdateSweetDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        price: number;
        quantity: number;
        description: string | null;
        imageUrl: string | null;
    }>;
    deleteSweet(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        price: number;
        quantity: number;
        description: string | null;
        imageUrl: string | null;
    }>;
    searchSweets(query: string, category?: string, minPrice?: number, maxPrice?: number): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        price: number;
        quantity: number;
        description: string | null;
        imageUrl: string | null;
    }[]>;
    purchaseSweet(id: string, quantity: number): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        price: number;
        quantity: number;
        description: string | null;
        imageUrl: string | null;
    }>;
    restockSweet(id: string, quantity: number): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        category: string;
        price: number;
        quantity: number;
        description: string | null;
        imageUrl: string | null;
    }>;
}
