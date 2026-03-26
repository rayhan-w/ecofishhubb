import { Router } from 'express';
import * as statsController from '../controllers/publicationStatsController';
import { authenticate, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/', statsController.getPublicationStats);
router.post('/', authenticate, adminOnly, statsController.createPublicationStats);
router.put('/:id', authenticate, adminOnly, statsController.updatePublicationStats);
router.delete('/:id', authenticate, adminOnly, statsController.deletePublicationStats);

export default router;
