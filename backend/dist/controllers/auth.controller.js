"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const zod_1 = require("zod");
const registerSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    username: zod_1.z.string().min(3),
    password: zod_1.z.string().min(6)
});
const loginSchema = zod_1.z.object({
    email: zod_1.z.string().email(),
    password: zod_1.z.string()
});
class AuthController {
    constructor() {
        this.authService = new auth_service_1.AuthService();
        this.register = async (req, res) => {
            try {
                const validatedData = registerSchema.parse(req.body);
                const user = await this.authService.register(validatedData);
                res.status(201).json({
                    message: 'User registered successfully',
                    user: {
                        id: user.id,
                        email: user.email,
                        username: user.username,
                        role: user.role
                    }
                });
            }
            catch (error) {
                if (error instanceof zod_1.z.ZodError) {
                    return res.status(400).json({ error: 'Validation failed', details: error.errors });
                }
                res.status(400).json({ error: error.message });
            }
        };
        this.login = async (req, res) => {
            try {
                const validatedData = loginSchema.parse(req.body);
                const result = await this.authService.login(validatedData);
                res.json({
                    message: 'Login successful',
                    user: result.user,
                    token: result.token
                });
            }
            catch (error) {
                if (error instanceof zod_1.z.ZodError) {
                    return res.status(400).json({ error: 'Validation failed', details: error.errors });
                }
                res.status(401).json({ error: error.message });
            }
        };
    }
}
exports.AuthController = AuthController;
