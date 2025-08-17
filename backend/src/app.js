import express from 'express';
import cors from 'cors';

const app = express();

app.use(express.json({ limit: '16kb' }));
app.use(cors({ origin: process.env.CORS_ORIGIN_URL, credentials: true }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));
app.use(appLogger);

// Routing
import userRoutes from './routes/user.routes.js';
import appLogger from './middlewares/app_logger.js';
app.use('/api/v1/users', userRoutes);

app.get('/', (req, res) => {
  res.status(200).json({ welcomeMessage: 'Welcome to Rabbit API.' });
});

export { app };
