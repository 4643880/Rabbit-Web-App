import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate_zod.middleware.js';
import cartController from '../controllers/cart.controller.js';
import {
  cartItemSchema,
  cartSchema,
  cartQtyUpdateSchema,
  getCartItemsSchema,
  mergeCartSchema,
  mergeCartLocalSchema
} from '../validators/cart.validator.js';

const router = express.Router();

/**
 * @desc    Get all items in the user's cart
 * @route   GET /api/v1/cart
 * @access  Public (Does not require Token)
 */
router.route('/').get(
  validate(getCartItemsSchema, 'query'),
  // verifyJwtMiddleware,
  cartController.getCartItems
);

/**
 * @desc    Add a product to the cart
 * @route   POST /api/v1/cart
 * @access  Public (Does not require Token)
 */
router.route('/').post(
  // onlyValidId,
  validate(cartSchema, 'body'),
  validate(cartItemSchema, 'body'),
  // verifyJwtMiddleware,
  cartController.addToCart
);

/**
 * @desc    Update product quantity in the cart
 * @route   PUT /api/v1/cart
 * @access  Public (Does not require Token)
 */
router.route('/').put(
  validate(cartSchema, 'body'),
  validate(cartQtyUpdateSchema, 'body'),
  // verifyJwtMiddleware,
  cartController.updateCart
);

/**
 * @desc    Delete all items from the cart
 * @route   DELETE /api/v1/cart
 * @access  Public (Does not require Token)
 */
router.route('/').delete(
  // verifyJwtMiddleware,
  cartController.deleteCart
);

/**
 * @desc    Merge guest cart into user cart on login
 * @route   POST /api/v1/cart/merge
 * @access  Private (requires authentication)
 */
router
  .route('/merge')
  .post(
    validate(mergeCartSchema, 'body'),
    verifyJwtMiddleware,
    cartController.mergeCart
  );

/**
 * @desc    Merge guest cart into user cart on login
 * @route   POST /api/v1/cart/mergelocalcart
 * @access  Private (requires authentication)
 */
router
  .route('/merge-local-cart')
  .post(
    validate(mergeCartLocalSchema, 'body'),
    verifyJwtMiddleware,
    cartController.mergeLocalCart
  );

export default router;
