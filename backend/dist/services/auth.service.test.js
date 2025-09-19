"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const auth_service_1 = require("./auth.service");
describe('AuthService', () => {
    let authService;
    beforeEach(() => {
        authService = new auth_service_1.AuthService();
    });
    describe('register', () => {
        it('should create a new user with hashed password', async () => {
            const userData = {
                email: 'test@example.com',
                username: 'testuser',
                password: 'password123'
            };
            const user = await authService.register(userData);
            expect(user.email).toBe(userData.email);
            expect(user.username).toBe(userData.username);
            expect(user.password).not.toBe(userData.password);
            expect(user.role).toBe('USER');
        });
        it('should throw error if email already exists', async () => {
            const userData = {
                email: 'test@example.com',
                username: 'testuser',
                password: 'password123'
            };
            await authService.register(userData);
            await expect(authService.register({
                ...userData,
                username: 'different'
            })).rejects.toThrow('Email already exists');
        });
    });
    describe('login', () => {
        it('should return user and token for valid credentials', async () => {
            const userData = {
                email: 'test@example.com',
                username: 'testuser',
                password: 'password123'
            };
            await authService.register(userData);
            const result = await authService.login({
                email: userData.email,
                password: userData.password
            });
            expect(result.user.email).toBe(userData.email);
            expect(result.token).toBeDefined();
        });
        it('should throw error for invalid credentials', async () => {
            await expect(authService.login({
                email: 'nonexistent@example.com',
                password: 'wrongpassword'
            })).rejects.toThrow('Invalid credentials');
        });
    });
});
