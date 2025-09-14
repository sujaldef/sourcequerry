import { Router } from 'express';
import { requireAuth } from '../middleware/authMiddleware';
import { postQuery, getHistory } from '../controllers/chatController';

const r = Router();
r.post('/query', requireAuth, postQuery);
r.get('/history', requireAuth, getHistory);

export default r;