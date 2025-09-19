"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SweetController = void 0;
const sweet_service_1 = require("../services/sweet.service");
const zod_1 = require("zod");
const createSweetSchema = zod_1.z.object({
    name: zod_1.z.string().min(1),
    category: zod_1.z.string().min(1),
    price: zod_1.z.number().positive(),
    quantity: zod_1.z.number().int().min(0),
    description: zod_1.z.string().optional(),
    imageUrl: zod_1.z.string().url().optional()
});
const updateSweetSchema = createSweetSchema.partial();
const purchaseSchema = zod_1.z.object({
    quantity: zod_1.z.number().int().positive()
});
const restockSchema = zod_1.z.object({
    quantity: zod_1.z.number().int().positive()
});
class SweetController {
    constructor() {
        this.sweetService = new sweet_service_1.SweetService();
        this.createSweet = async (req, res) => {
            try {
                const validatedData = createSweetSchema.parse(req.body);
                const sweet = await this.sweetService.createSweet(validatedData);
                res.status(201).json({
                    message: 'Sweet created successfully',
                    sweet
                });
            }
            catch (error) {
                if (error instanceof zod_1.z.ZodError) {
                    return res.status(400).json({ error: 'Validation failed', details: error.errors });
                }
                res.status(400).json({ error: error.message });
            }
        };
        this.getAllSweets = async (req, res) => {
            try {
                const sweets = await this.sweetService.getAllSweets();
                res.json({ sweets });
            }
            catch (error) {
                res.status(500).json({ error: error.message });
            }
        };
        this.getSweetById = async (req, res) => {
            try {
                const sweet = await this.sweetService.getSweetById(req.params.id);
                res.json({ sweet });
            }
            catch (error) {
                res.status(404).json({ error: error.message });
            }
        };
        this.updateSweet = async (req, res) => {
            try {
                const validatedData = updateSweetSchema.parse(req.body);
                const sweet = await this.sweetService.updateSweet(req.params.id, validatedData);
                res.json({
                    message: 'Sweet updated successfully',
                    sweet
                });
            }
            catch (error) {
                if (error instanceof zod_1.z.ZodError) {
                    return res.status(400).json({ error: 'Validation failed', details: error.errors });
                }
                res.status(400).json({ error: error.message });
            }
        };
        this.deleteSweet = async (req, res) => {
            try {
                await this.sweetService.deleteSweet(req.params.id);
                res.json({ message: 'Sweet deleted successfully' });
            }
            catch (error) {
                res.status(400).json({ error: error.message });
            }
        };
        this.searchSweets = async (req, res) => {
            try {
                const { q, category, minPrice, maxPrice } = req.query;
                const sweets = await this.sweetService.searchSweets(q, category, minPrice ? parseFloat(minPrice) : undefined, maxPrice ? parseFloat(maxPrice) : undefined);
                res.json({ sweets });
            }
            catch (error) {
                res.status(500).json({ error: error.message });
            }
        };
        this.purchaseSweet = async (req, res) => {
            try {
                const { quantity } = purchaseSchema.parse(req.body);
                const sweet = await this.sweetService.purchaseSweet(req.params.id, quantity);
                res.json({
                    message: 'Purchase successful',
                    sweet
                });
            }
            catch (error) {
                if (error instanceof zod_1.z.ZodError) {
                    return res.status(400).json({ error: 'Validation failed', details: error.errors });
                }
                res.status(400).json({ error: error.message });
            }
        };
        this.restockSweet = async (req, res) => {
            try {
                const { quantity } = restockSchema.parse(req.body);
                const sweet = await this.sweetService.restockSweet(req.params.id, quantity);
                res.json({
                    message: 'Restock successful',
                    sweet
                });
            }
            catch (error) {
                if (error instanceof zod_1.z.ZodError) {
                    return res.status(400).json({ error: 'Validation failed', details: error.errors });
                }
                res.status(400).json({ error: error.message });
            }
        };
    }
}
exports.SweetController = SweetController;
