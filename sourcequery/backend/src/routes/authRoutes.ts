import { Router } from 'express';
import { signup, login, me } from '../controllers/authController';
import { requireAuth } from '../middleware/authMiddleware';

const r = Router();
r.post('/signup', signup);
r.post('/login', login);
r.get('/me', requireAuth, me);
export default r;