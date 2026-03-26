import { Router } from 'express';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

export default router;
