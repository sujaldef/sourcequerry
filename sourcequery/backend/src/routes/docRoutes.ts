import { Router } from 'express';
import multer from 'multer';
import { requireAuth } from '../middleware/authMiddleware';
import { uploadDoc, listDocs } from '../controllers/docController';

const upload = multer({ dest: 'uploads/' });
const r = Router();

r.post('/upload', requireAuth, upload.single('file'), uploadDoc);
r.get('/list', requireAuth, listDocs);

export default r;