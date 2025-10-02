import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';
import adminOrderController from '../controllers/admin.order.controller.js';

const router = express.Router();

/**
 * @desc    Get all Orders for admin panel
 * @route   GET /api/v1/admin/orders
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/')
  .get(verifyJwtMiddleware, isAdmin, adminOrderController.getAlLOrders);

export default router;
