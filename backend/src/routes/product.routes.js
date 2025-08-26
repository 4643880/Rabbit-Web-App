import express from 'express';
import validate from '../middlewares/validate_zod.middleware.js';
import {
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/product.controller.js';
import {
  productZodSchema,
  productUpdateZodSchema
} from '../validations/product.validation.js';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';

const router = express.Router();

// Create Products
router
  .route('/')
  .post(
    validate(productZodSchema),
    verifyJwtMiddleware,
    isAdmin,
    createProduct
  );

// Update Product
router
  .route('/:id')
  .put(
    validate(productUpdateZodSchema),
    verifyJwtMiddleware,
    isAdmin,
    updateProduct
  );

router.route('/:id').delete(verifyJwtMiddleware, isAdmin, deleteProduct);

export default router;
