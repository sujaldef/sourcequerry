import express from 'express';
import { uploadDoc, listDocs } from '../controllers/docController';
import multer from 'multer';

const upload = multer({ dest: 'uploads/' }); // Ensure uploads/ directory exists

const router = express.Router();

router.post('/upload', upload.single('file'), uploadDoc); // Handles file uploads
router.get('/list', listDocs);

export default router;