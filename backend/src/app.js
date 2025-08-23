import express from 'express';
import cors from 'cors';
import errorHandler from './middlewares/error_handler.js';
import userRoutes from './routes/user.routes.js';
import appLogger from './middlewares/app_logger.js';
import StatusCodes from './constants/status_codes.js';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json({ limit: '16kb' }));
app.use(cors({ origin: process.env.CORS_ORIGIN_URL, credentials: true }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));
app.use(appLogger);
app.use(cookieParser());

// Routing
app.use('/api/v1/users', userRoutes);
app.use(errorHandler); // Global error handler must be after the userRoutes

app.get('/', (req, res) => {
  res.status(StatusCodes.OK).json({ welcomeMessage: 'Welcome to Rabbit API.' });
});

export { app };
