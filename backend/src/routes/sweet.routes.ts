import { Router } from 'express';
import { SweetController } from '../controllers/sweet.controller';
import { authenticateToken, requireAdmin } from '../middleware/auth.middleware';

const router = Router();
const sweetController = new SweetController();

// Public routes (for search)
router.get('/search', sweetController.searchSweets);

// Protected routes
router.use(authenticateToken);

router.post('/', requireAdmin, sweetController.createSweet);
router.get('/', sweetController.getAllSweets);
router.get('/:id', sweetController.getSweetById);
router.put('/:id', requireAdmin, sweetController.updateSweet);
router.delete('/:id', requireAdmin, sweetController.deleteSweet);

// Inventory management
router.post('/:id/purchase', sweetController.purchaseSweet);
router.post('/:id/restock', requireAdmin, sweetController.restockSweet);

export default router;