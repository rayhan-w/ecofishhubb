import { Router } from 'express';
import * as alumniController from '../controllers/alumniController';
import { authenticate, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/', alumniController.getAlumni);
router.post('/', authenticate, adminOnly, alumniController.createAlumni);
router.put('/:id', authenticate, adminOnly, alumniController.updateAlumni);
router.delete('/:id', authenticate, adminOnly, alumniController.deleteAlumni);

export default router;
