import { Router } from 'express';
import { getSessions, createSession, deleteSession, getMessages, sendMessage, renameSession } from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.use(protect);

router.get('/sessions', getSessions);
router.post('/sessions', createSession);
router.delete('/sessions/:id', deleteSession);
router.patch('/sessions/:id/title', renameSession);
router.get('/sessions/:id/messages', getMessages);
router.post('/sessions/:id/messages', sendMessage);

export default router;
