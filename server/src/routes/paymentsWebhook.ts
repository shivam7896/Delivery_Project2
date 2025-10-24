import express, { Router } from 'express';
import { webhook } from '../controllers/paymentController';

const router = Router();

// Must be mounted BEFORE express.json()
router.post('/webhook', express.raw({ type: 'application/json' }), webhook);

export default router;
