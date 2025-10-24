import { Router } from 'express';
import { createPaymentIntent } from '../controllers/paymentController';
import { requireAuth } from '../middleware/auth';

const router = Router();

router.post('/intent', requireAuth(['customer', 'admin', 'courier']), createPaymentIntent);

export default router;
