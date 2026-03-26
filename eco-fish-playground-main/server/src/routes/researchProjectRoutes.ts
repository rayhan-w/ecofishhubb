import { Router } from 'express';
import * as projectController from '../controllers/researchProjectController';
import { authenticate, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/', projectController.getResearchProjects);
router.post('/', authenticate, adminOnly, projectController.createResearchProject);
router.put('/:id', authenticate, adminOnly, projectController.updateResearchProject);
router.delete('/:id', authenticate, adminOnly, projectController.deleteResearchProject);

export default router;
