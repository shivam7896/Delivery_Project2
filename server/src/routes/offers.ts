import { Router } from 'express';
import { requireAuth } from '../middleware/auth';
import { createOffer, listOffers } from '../controllers/offerController';

const router = Router();

router.get('/', listOffers);
router.post('/', requireAuth(['admin']), createOffer);

export default router;
