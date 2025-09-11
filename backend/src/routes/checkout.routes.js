import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware';
import { checkoutZodSchema } from '../validations/checkout.validation';
import validate from '../middlewares/validate_zod.middleware';
import checkoutController from '../controllers/checkout.controller';

const router = express.Router();

router
  .route('/')
  .post(
    validate(checkoutZodSchema, 'body'),
    verifyJwtMiddleware,
    checkoutController.createCheckout
  );
