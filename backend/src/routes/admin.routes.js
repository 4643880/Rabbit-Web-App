import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';
import adminController from '../controllers/admin.controller.js';
import validate from '../middlewares/validate_zod.middleware.js';
import { createUserSchema } from '../validators/admin.validator.js';

const router = express.Router();

/**
 * @desc    Get all users
 * @route   GET /api/v1/admin/users
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/')
  .get(verifyJwtMiddleware, isAdmin, adminController.getAllUsers);

/**
 * @desc    Admin Can Add New User
 * @route   POST /api/v1/admin/users
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/')
  .post(
    validate(createUserSchema, 'body'),
    verifyJwtMiddleware,
    isAdmin,
    adminController.addUser
  );

export default router;
