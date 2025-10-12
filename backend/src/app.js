import express from 'express';
import cors from 'cors';
import errorHandler from './middlewares/error_handler.middleware.js';
import userRoutes from './routes/user.routes.js';
import productRoutes from './routes/product.routes.js';
import appLogger from './middlewares/app_logger.middleware.js';
import StatusCodes from './constants/status_codes.js';
import cookieParser from 'cookie-parser';
import methodNotAllowed from './middlewares/method_not_allowed.middleware.js';
import cartRoutes from './routes/cart.routes.js';
import checkoutRoutes from './routes/checkout.routes.js';
import orderRoutes from './routes/order.routes.js';
import uploadRoutes from './routes/upload.routes.js';
import subscriberRoutes from './routes/subscriber.routes.js';
import adminRoutes from './routes/admin.users.routes.js';
import adminProductRoutes from './routes/admin.product.routes.js';
import adminOrderRoutes from './routes/admin.order.routes.js';
import { allowedOrigins } from './constants/constants.js';

const app = express();

app.use(express.json({ limit: '16kb' }));
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true); // will allow 
      } else {
        callback(new Error('CORS not allowed for this origin'));
      }
    },
    credentials: true
  })
);
app.use(express.urlencoded({ extended: true, limit: '16kb' }));
app.use(express.static('public'));
app.use(appLogger);
app.use(cookieParser());

// Routing
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/products', productRoutes);
app.use('/api/v1/cart', cartRoutes);
app.use('/api/v1/checkout', checkoutRoutes);
app.use('/api/v1/orders', orderRoutes);
app.use('/api/v1/upload', uploadRoutes);
app.use('/api/v1/subscribe', subscriberRoutes);
app.use('/api/v1/admin/users', adminRoutes);
app.use('/api/v1/admin/products', adminProductRoutes);
app.use('/api/v1/admin/orders', adminOrderRoutes);

app.use(errorHandler); // Global error handler must be after the routes
// Add at the end of all routes to catch-all  unsupported routes or methods e.g user hit post method but api expects put method
app.use(methodNotAllowed);

app.get('/', (req, res) => {
  res.status(StatusCodes.OK).json({ welcomeMessage: 'Welcome to Rabbit API.' });
});

export { app };
