import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';
import adminProductController from '../controllers/admin.product.controller.js';
import validate from '../middlewares/validate_zod.middleware.js';
import {
  productUpdateZodSchema,
  productZodSchema
} from '../validators/product.validator.js';
import { onlyValidId } from '../middlewares/only_valid_id.middleware.js';
import { productParamSchema } from '../validators/product.params.validator.js';

const router = express.Router();

/**
 * @desc    Get all products for admin panel
 * @route   GET /api/v1/admin/products
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/')
  .get(verifyJwtMiddleware, isAdmin, adminProductController.getAllProducts);

/**
 * @desc    Create a new product
 * @route   POST /api/v1/admin/products
 * @access  Private/Admin
 */
router
  .route('/')
  .post(
    validate(productZodSchema),
    verifyJwtMiddleware,
    isAdmin,
    adminProductController.createProduct
  );

/**
 * @desc    Update product by ID
 * @route   PUT /api/v1/admin/products/:id
 * @access  Private/Admin
 */
router
  .route('/:id')
  .put(
    onlyValidId,
    validate(productParamSchema, 'params'),
    validate(productUpdateZodSchema, 'body'),
    verifyJwtMiddleware,
    isAdmin,
    adminProductController.updateProduct
  );

/**
 * @desc    Delete product by ID
 * @route   DELETE /api/v1/admin/products/:id
 * @access  Private/Admin
 */
router
  .route('/:id')
  .delete(verifyJwtMiddleware, isAdmin, adminProductController.deleteProduct);

export default router;
