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

/**
 * @desc    Create a new product
 * @route   POST /api/v1/products
 * @access  Private/Admin
 */
router
  .route('/')
  .post(
    validate(productZodSchema),
    verifyJwtMiddleware,
    isAdmin,
    createProduct
  );

/**
 * @desc    Get all products (with optional filters like category, price, etc.)
 * @route   GET /api/v1/products
 * @access  Private (requires authentication)
 */
router
  .route('/')
  .get(
    validate(getAllProductsQuerySchema),
    verifyJwtMiddleware,
    getAllProducts
  );

/**
 * @desc    Get best-selling product (highest rating or sales)
 * @route   GET /api/v1/products/best-seller
 * @access  Private (requires authentication)
 */
router.route('/best-seller').get(verifyJwtMiddleware, getBestSeller);

/**
 * @desc    Get newly arrived products
 * @route   GET /api/v1/products/new-arrivals
 * @access  Private (requires authentication)
 */
router.route('/new-arrivals').get(verifyJwtMiddleware, getNewArrivals);

/**
 * @desc    Get similar products based on product ID
 * @route   GET /api/v1/products/similar/:id
 * @access  Private (requires authentication)
 */
router
  .route('/similar/:id')
  .get(
    onlyValidId,
    validate(productParamSchema, 'params'),
    verifyJwtMiddleware,
    getSimilarProducts
  );

/**
 * @desc    Get single product by ID
 * @route   GET /api/v1/products/:id
 * @access  Private (requires authentication)
 */
router
  .route('/:id') // mujhay ye wala route trigger nhi karna because it trigger zod validation for id
  .get(
    onlyValidId,
    validate(productParamSchema, 'params'),
    verifyJwtMiddleware,
    getProduct
  );

/**
 * @desc    Update product by ID
 * @route   PUT /api/v1/products/:id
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
    updateProduct
  );

/**
 * @desc    Delete product by ID
 * @route   DELETE /api/v1/products/:id
 * @access  Private/Admin
 */
router.route('/:id').delete(verifyJwtMiddleware, isAdmin, deleteProduct);

export default router;
