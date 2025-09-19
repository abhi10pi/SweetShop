"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const index_1 = __importDefault(require("../index"));
describe('Auth Routes', () => {
    describe('POST /api/auth/register', () => {
        it('should register a new user', async () => {
            const userData = {
                email: 'test@example.com',
                username: 'testuser',
                password: 'password123'
            };
            const response = await (0, supertest_1.default)(index_1.default)
                .post('/api/auth/register')
                .send(userData)
                .expect(201);
            expect(response.body.message).toBe('User registered successfully');
            expect(response.body.user.email).toBe(userData.email);
            expect(response.body.user.username).toBe(userData.username);
        });
        it('should return validation error for invalid data', async () => {
            const response = await (0, supertest_1.default)(index_1.default)
                .post('/api/auth/register')
                .send({
                email: 'invalid-email',
                username: 'ab',
                password: '123'
            })
                .expect(400);
            expect(response.body.error).toBe('Validation failed');
        });
    });
    describe('POST /api/auth/login', () => {
        beforeEach(async () => {
            await (0, supertest_1.default)(index_1.default)
                .post('/api/auth/register')
                .send({
                email: 'test@example.com',
                username: 'testuser',
                password: 'password123'
            });
        });
        it('should login with valid credentials', async () => {
            const response = await (0, supertest_1.default)(index_1.default)
                .post('/api/auth/login')
                .send({
                email: 'test@example.com',
                password: 'password123'
            })
                .expect(200);
            expect(response.body.message).toBe('Login successful');
            expect(response.body.token).toBeDefined();
            expect(response.body.user.email).toBe('test@example.com');
        });
        it('should return error for invalid credentials', async () => {
            const response = await (0, supertest_1.default)(index_1.default)
                .post('/api/auth/login')
                .send({
                email: 'test@example.com',
                password: 'wrongpassword'
            })
                .expect(401);
            expect(response.body.error).toBe('Invalid credentials');
        });
    });
});
