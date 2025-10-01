import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import isAdmin from '../middlewares/is_admin.middleware.js';
import adminController from '../controllers/admin.users.controller.js';
import validate from '../middlewares/validate_zod.middleware.js';
import {
  createUserSchema,
  updateUserSchema
} from '../validators/admin.validator.js';
import { onlyValidId } from '../middlewares/only_valid_id.middleware.js';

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

/**
 * @desc    Admin Can Update User Info (name, email, role)
 * @route   PUT /api/v1/admin/users/:id
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/:id')
  .put(
    onlyValidId,
    validate(updateUserSchema, 'body'),
    verifyJwtMiddleware,
    isAdmin,
    adminController.updateUser
  );

/**
 * @desc    Admin Can Delete a User
 * @route   DELETE /api/v1/admin/users/:id
 * @access  Private (requires authentication & only admin can access it)
 */
router
  .route('/:id')
  .delete(
    onlyValidId,
    verifyJwtMiddleware,
    isAdmin,
    adminController.deleteUser
  );

export default router;
