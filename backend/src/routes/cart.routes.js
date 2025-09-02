import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate_zod.middleware.js';
import cartController from '../controllers/cart.controller.js';
import { cartSchema } from '../validations/cart.validation.js';

const router = express.Router();

// Add product to cart as Guest or LoggedIn User
router.route('/').post(
  // onlyValidId,
  validate(cartSchema, 'body'),
  verifyJwtMiddleware,
  cartController.addToCart
);

export default router;
