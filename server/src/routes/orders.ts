import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { createOrder, myOrders, updateOrderStatus } from '../controllers/orderController';

const router = Router();

router.get('/me', requireAuth(['customer', 'admin', 'courier']), myOrders);
router.post('/', requireAuth(['customer']), createOrder);
router.patch('/:id/status', requireAuth(['admin', 'courier']), updateOrderStatus);

export default router;
