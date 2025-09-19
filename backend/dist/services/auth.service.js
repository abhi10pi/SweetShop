"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const prisma_1 = __importDefault(require("../config/prisma"));
class AuthService {
    async register(userData) {
        const existingUser = await prisma_1.default.user.findUnique({
            where: { email: userData.email }
        });
        if (existingUser) {
            throw new Error('Email already exists');
        }
        const hashedPassword = await bcrypt_1.default.hash(userData.password, 10);
        const user = await prisma_1.default.user.create({
            data: {
                email: userData.email,
                username: userData.username,
                password: hashedPassword,
            }
        });
        return user;
    }
    async login(loginData) {
        const user = await prisma_1.default.user.findUnique({
            where: { email: loginData.email }
        });
        if (!user) {
            throw new Error('Invalid credentials');
        }
        const isValidPassword = await bcrypt_1.default.compare(loginData.password, user.password);
        if (!isValidPassword) {
            throw new Error('Invalid credentials');
        }
        const token = jsonwebtoken_1.default.sign({ userId: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: '24h' });
        return {
            user: {
                id: user.id,
                email: user.email,
                username: user.username,
                role: user.role
            },
            token
        };
    }
}
exports.AuthService = AuthService;
