import express from 'express';
import validate from '../middlewares/validate_zod.middleware.js';
import { createProduct } from '../controllers/product.controller.js';
import { productZodSchema } from '../validations/product.validation.js';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';

const router = express.Router();

// All Products
router
  .route('/')
  .post(
    validate(productZodSchema),
    verifyJwtMiddleware,
    isAdmin,
    createProduct
  );

export default router;
