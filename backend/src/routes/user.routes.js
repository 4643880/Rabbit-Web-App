import express from 'express';
import { loginUser, registerUser } from '../controllers/user.controller.js';
import { loginSchema, registerSchema } from '../validations/user.validation.js';
import validate from '../middlewares/validate.js';

const router = express.Router();

router.route('/register').post(validate(registerSchema), registerUser);
router.route('/login').post(validate(loginSchema), loginUser);

export default router;
