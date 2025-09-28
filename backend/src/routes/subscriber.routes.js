import express from 'express';
import validate from '../middlewares/validate_zod.middleware.js';
import { subscribeSchema } from '../validators/subscriber.validator.js';
import subscriberController from '../controllers/subscriber.controller.js';

const router = express.Router();

/**
 * @desc    Subscribe with email
 * @route   POST /api/v1/subscribe
 * @access  Public (Does not require authentication)
 */
router
  .route('/')
  .post(validate(subscribeSchema), subscriberController.subscribeNewsletter);

export default router;
