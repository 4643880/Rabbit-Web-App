import express from 'express';
import validate from '../middlewares/validate_zod.middleware.js';
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProducts
} from '../controllers/product.controller.js';
import {
  productZodSchema,
  productUpdateZodSchema
} from '../validations/product.validation.js';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';
import { getAllProductsQuerySchema } from '../validations/product.query.validation.js';

const router = express.Router();

// Create Product
router
  .route('/')
  .post(
    validate(productZodSchema),
    verifyJwtMiddleware,
    isAdmin,
    createProduct
  );

// Read Product
router
  .route('/')
  .get(
    validate(getAllProductsQuerySchema),
    verifyJwtMiddleware,
    getAllProducts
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

// Delete Product
router.route('/:id').delete(verifyJwtMiddleware, isAdmin, deleteProduct);

export default router;
