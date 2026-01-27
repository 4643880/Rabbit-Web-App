import express from 'express';
import validate from '../middlewares/validate_zod.middleware.js';
import {
  getAllProducts,
  getProduct,
  getSimilarProducts,
  getBestSeller,
  getNewArrivals
} from '../controllers/product.controller.js';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import { getAllProductsQuerySchema } from '../validators/product.query.validator.js';
import { productParamSchema } from '../validators/product.params.validator.js';
import { onlyValidId } from '../middlewares/only_valid_id.middleware.js';

const router = express.Router();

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

export default router;
