import express from 'express';
import validate from '../middlewares/validate_zod.middleware.js';
import {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  getSimilarProducts,
  getBestSeller,
  getNewArrivals
} from '../controllers/product.controller.js';
import {
  productZodSchema,
  productUpdateZodSchema
} from '../validations/product.validation.js';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';
import { getAllProductsQuerySchema } from '../validations/product.query.validation.js';
import { productParamSchema } from '../validations/product.params.validations.js';
import { onlyValidId } from '../middlewares/only_valid_id.middleware.js';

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

// Get All Products with Optional Filters
router
  .route('/')
  .get(
    validate(getAllProductsQuerySchema),
    verifyJwtMiddleware,
    getAllProducts
  );

// Best Seller - Product with highest rating
router.route('/best-seller').get(verifyJwtMiddleware, getBestSeller);

// New Arrivals
router.route('/new-arrivals').get(verifyJwtMiddleware, getNewArrivals); // jab wrong endpoint hit hota ha e.g new-arrivalwrong to below jata ha

// Get Similar Products
router
  .route('/similar/:id')
  .get(
    onlyValidId,
    validate(productParamSchema, 'params'),
    verifyJwtMiddleware,
    getSimilarProducts
  );

// Read Product (Get single Product)
router
  .route('/:id') // mujhay ye wala route trigger nhi karna because it trigger zod validation for id
  .get(
    onlyValidId,
    validate(productParamSchema, 'params'),
    verifyJwtMiddleware,
    getProduct
  );

// Update Product
router
  .route('/:id')
  .put(
    onlyValidId,
    validate(productParamSchema, 'params'),
    validate(productUpdateZodSchema, 'body'),
    verifyJwtMiddleware,
    isAdmin,
    updateProduct
  );

// Delete Product
router.route('/:id').delete(verifyJwtMiddleware, isAdmin, deleteProduct);

export default router;
