import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import { checkoutZodSchema } from '../validations/checkout.validation.js';
import validate from '../middlewares/validate_zod.middleware.js';
import checkoutController from '../controllers/checkout.controller.js';
import { onlyValidId } from '../middlewares/only_valid_id.middleware.js';

const router = express.Router();

/**
 * @desc    Create a new checkout session (process order & initiate payment)
 * @route   POST /api/v1/checkout
 * @access  Private (requires authentication)
 */
router
  .route('/')
  .post(
    validate(checkoutZodSchema, 'body'),
    verifyJwtMiddleware,
    checkoutController.createCheckout
  );

/**
 * @desc    Update checkout to paid
 * @route   PUT /api/checkout/:id/pay
 * @access  Private (customer)
 */
router
  .route('/:id/pay')
  .put(
    verifyJwtMiddleware,
    onlyValidId,
    checkoutController.updateCheckoutToPaid
  );

/**
 * @desc Finalize checkout
 * @route PUT /api/checkout/:id/finalize
 * @access Private (customer)
 *
 */
router
  .route('/:id/finalize')
  .put(verifyJwtMiddleware, onlyValidId, checkoutController.finalizeCheckout);

export default router;
