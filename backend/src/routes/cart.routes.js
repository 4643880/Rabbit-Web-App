import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware';
import validate from '../middlewares/validate_zod.middleware';
import cartController from '../controllers/cart.controller';
import { cartItemSchema } from '../validations/cart.validation';

const router = express.Router();

// Add product to cart as Guest or LoggedIn User
router.route('/').post(
  // onlyValidId,
  validate(cartItemSchema, 'body'),
  verifyJwtMiddleware,
  cartController.addToCart
);

export default router;
