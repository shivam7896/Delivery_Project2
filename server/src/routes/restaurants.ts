import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { createRestaurant, listRestaurants } from '../controllers/restaurantController';

const router = Router();

router.get('/', listRestaurants);
router.post('/', requireAuth(['admin']), createRestaurant);

export default router;
