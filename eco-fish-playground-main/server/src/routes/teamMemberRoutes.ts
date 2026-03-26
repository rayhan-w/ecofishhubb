import { Router } from 'express';
import * as teamMemberController from '../controllers/teamMemberController';
import { authenticate, adminOnly } from '../middleware/auth';

const router = Router();

router.get('/', teamMemberController.getTeamMembers);
router.post('/', authenticate, adminOnly, teamMemberController.createTeamMember);
router.put('/:id', authenticate, adminOnly, teamMemberController.updateTeamMember);
router.delete('/:id', authenticate, adminOnly, teamMemberController.deleteTeamMember);

export default router;
