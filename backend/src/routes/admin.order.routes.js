import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';
import adminOrderController from '../controllers/admin.order.controller.js';
import { onlyValidId } from '../middlewares/only_valid_id.middleware.js';
import validate from '../middlewares/validate_zod.middleware.js';
import { orderStatusSchema } from '../validators/order.validator.js';

const router = express.Router();

/**
 * @desc    Get all Orders for admin panel
 * @route   GET /api/v1/admin/orders
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/')
  .get(verifyJwtMiddleware, isAdmin, adminOrderController.getAlLOrders);

/**
 * @desc    Update Order Status from admin panel
 * @route   PUT /api/v1/admin/orders/:id/status
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/:id/status')
  .put(
    validate(orderStatusSchema, 'body', { required: true }),
    verifyJwtMiddleware,
    isAdmin,
    onlyValidId,
    adminOrderController.updateOrderStatus
  );

/**
 * @desc    Delete Order from admin panel
 * @route   Delete /api/v1/admin/orders/:id
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/:id')
  .delete(
    verifyJwtMiddleware,
    isAdmin,
    onlyValidId,
    adminOrderController.deleteOrder
  );

export default router;
