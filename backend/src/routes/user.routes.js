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

/**
 * @desc    Register a new user
 * @route   POST /api/v1/users/register
 * @access  Public
 */

router.route('/register').post(validate(registerSchema), registerUser);

/**
 * @desc    Authenticate user & return access token
 * @route   POST /api/v1/users/login
 * @access  Public
 */
router.route('/login').post(validate(loginSchema), loginUser);

/**
 * @desc    Renew session by validating refresh token & issuing a new access token
 * @route   POST /api/v1/users/validate-access-token
 * @access  Public (requires token)
 */
router
  .route('/validate-access-token')
  .post(validate(validateAccessTokenSchema), validateAccessToken);

/**
 * @desc    Get logged-in user profile
 * @route   GET /api/v1/users/profile
 * @access  Private (requires JWT)
 */
router.route('/profile').get(verifyJwtMiddleware, getUserProfile);

export default router;
