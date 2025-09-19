"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const sweet_controller_1 = require("../controllers/sweet.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
const sweetController = new sweet_controller_1.SweetController();
// Public routes (for search)
router.get('/search', sweetController.searchSweets);
// Protected routes
router.use(auth_middleware_1.authenticateToken);
router.post('/', auth_middleware_1.requireAdmin, sweetController.createSweet);
router.get('/', sweetController.getAllSweets);
router.get('/:id', sweetController.getSweetById);
router.put('/:id', auth_middleware_1.requireAdmin, sweetController.updateSweet);
router.delete('/:id', auth_middleware_1.requireAdmin, sweetController.deleteSweet);
// Inventory management
router.post('/:id/purchase', sweetController.purchaseSweet);
router.post('/:id/restock', auth_middleware_1.requireAdmin, sweetController.restockSweet);
exports.default = router;
