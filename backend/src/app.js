import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

const app = express();
dotenv.config();

app.use(express.json({ limit: '16kb' }));
app.use(cors({ origin: process.env.CORS_ORIGIN_URL, credentials: true }));
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.status(200).json({ welcomeMessage: 'Welcome to Rabbit API.' });
});

export { app };
