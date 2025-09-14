import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { errorHandler } from './middleware/errorHandler';
import { env } from './config/env';

import authRoutes from './routes/authRoutes';
import chatRoutes from './routes/chatRoutes';
import docRoutes from './routes/docRoutes';

const app = express();
app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/docs', docRoutes);

app.use(errorHandler);

export default app;