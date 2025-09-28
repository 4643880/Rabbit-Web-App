import express from 'express';
import verifyJwtMiddleware from '../middlewares/auth.middleware.js';
import upload from '../middlewares/multer.middleware.js';
import uploadController from '../controllers/upload.controller.js';

const router = express.Router();

/**
 * @desc    Uploading Image
 * @route   POST /api/v1/upload
 * @access  Private (requires authentication)
 */
router.route('/').post(
  verifyJwtMiddleware,
  upload.single('image'), // multer image, type file, size 10MB
  uploadController.uploadImage
);

export default router;
