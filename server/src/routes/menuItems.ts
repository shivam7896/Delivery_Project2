import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { createMenuItem, listMenuItems } from '../controllers/menuItemController';

const router = Router();

router.get('/', listMenuItems);
router.post('/', requireAuth(['admin']), createMenuItem);

export default router;
