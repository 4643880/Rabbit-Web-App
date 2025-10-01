import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';
import adminProductController from '../controllers/admin.product.controller.js';

const router = express.Router();

/**
 * @desc    Get all products for admin panel
 * @route   GET /api/v1/admin/products
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/')
  .get(verifyJwtMiddleware, isAdmin, adminProductController.getAllProducts);

export default router;
