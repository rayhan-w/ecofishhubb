import { Router } from 'express';
import * as publicationController from '../controllers/publicationController';
import { authenticate, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/', publicationController.getPublications);
router.post('/', authenticate, adminOnly, publicationController.createPublication);
router.put('/:id', authenticate, adminOnly, publicationController.updatePublication);
router.delete('/:id', authenticate, adminOnly, publicationController.deletePublication);

export default router;
