import express from 'express';
import {
  loginUser,
  registerUser,
  validateAccessToken
} from '../controllers/user.controller.js';
import {
  loginSchema,
  registerSchema,
  validateAccessTokenSchema
} from '../validations/user.validation.js';
import validate from '../middlewares/validate.js';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';

const router = express.Router();

router.route('/register').post(validate(registerSchema), registerUser);
router.route('/login').post(validate(loginSchema), loginUser);

router
  .route('/validate-access-token')
  .post(validate(validateAccessTokenSchema), validateAccessToken);

router.route('/profile').get(verifyJwtMiddleware, (_req, res) => {
  res.status(200).json({ success: true });
});

export default router;
