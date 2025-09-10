import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate_zod.middleware.js';
import cartController from '../controllers/cart.controller.js';
import {
  cartItemSchema,
  cartSchema,
  cartQtyUpdateSchema,
  getCartItemsSchema
} from '../validations/cart.validation.js';

const router = express.Router();

router
  .route('/')
  .get(
    validate(getCartItemsSchema, 'query'),
    verifyJwtMiddleware,
    cartController.getCartItems
  );

// Add product to cart as Guest or LoggedIn User
router.route('/').post(
  // onlyValidId,
  validate(cartSchema, 'body'),
  validate(cartItemSchema, 'body'),
  verifyJwtMiddleware,
  cartController.addToCart
);

// Update Quantity in the cart as Guest or LoggedIn User
router
  .route('/')
  .put(
    validate(cartSchema, 'body'),
    validate(cartQtyUpdateSchema, 'body'),
    verifyJwtMiddleware,
    cartController.updateCart
  );

// Delete cart as Guest or LoggedIn User
router.route('/').delete(verifyJwtMiddleware, cartController.deleteCart);

export default router;
