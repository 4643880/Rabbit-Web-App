import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import orderController from '../controllers/order.controller.js';

const router = express.Router();

/**
 * @desc My Orders
 * @route GET /api/orders/my-orders
 * @access Private (For Only LoggedIn Users)
 */

router.route('/my-orders').get(verifyJwtMiddleware, orderController.myOrders);

/**
 * @desc GEt order details by id
 * @route GET /api/orders/:id
 * @access Private (For Only LoggedIn Users)
 */

router.route('/:id').get(verifyJwtMiddleware, orderController.findOrderById);

export default router;
