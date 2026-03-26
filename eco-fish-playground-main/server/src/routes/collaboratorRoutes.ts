import { Router } from 'express';
import * as collaboratorController from '../controllers/collaboratorController';
import { authenticate, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/', collaboratorController.getCollaborators);
router.post('/', authenticate, adminOnly, collaboratorController.createCollaborator);
router.put('/:id', authenticate, adminOnly, collaboratorController.updateCollaborator);
router.delete('/:id', authenticate, adminOnly, collaboratorController.deleteCollaborator);

export default router;
