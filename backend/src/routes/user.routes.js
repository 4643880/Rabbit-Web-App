import express from 'express';
import {
  loginUser,
  registerUser,
  validateAccessToken,
  getUserProfile
} from '../controllers/user.controller.js';
import {
  loginSchema,
  registerSchema,
  validateAccessTokenSchema
} from '../validations/user.validation.js';
import validate from '../middlewares/validate_zod.middleware.js';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

router.route('/register').post(validate(registerSchema), registerUser);
router.route('/login').post(validate(loginSchema), loginUser);

router
  .route('/validate-access-token')
  .post(validate(validateAccessTokenSchema), validateAccessToken);

router.route('/profile').get(verifyJwtMiddleware, getUserProfile);

export default router;
