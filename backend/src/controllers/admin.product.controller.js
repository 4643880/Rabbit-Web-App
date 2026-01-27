import StatusCodes from '../constants/status_codes.js';
import adminProductService from '../services/admin.product.service.js';
import ApiError from '../utils/api_error_handler.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class AdminProductController {
  getAllProducts = asyncHandler(async (req, res, _next) => {
    const products = await adminProductService.getAllProducts();

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          products,
          'success',
          'Products Fetched Successfully!'
        )
      );
  });

  deleteProduct = asyncHandler(async (req, res, _next) => {
    const id = req.params.id;

    if (!id) {
      throw new ApiError(StatusCodes.BAD_REQUEST, 'Product ID is required.');
    }

    const deletedProduct = await adminProductService.deleteProduct(id);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          deletedProduct,
          'success',
          'Product deleted successfully'
        )
      );
  });

  updateProduct = asyncHandler(async (req, res, _next) => {
    const id = req.params.id;
    const data = req.body;

    if (!id) {
      throw new ApiError(StatusCodes.BAD_REQUEST, 'Product ID is required.');
    }

    const fetchedProduct = await adminProductService.updateProduct(id, data);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          fetchedProduct,
          'success',
          'Product updated successfully!'
        )
      );
  });

  createProduct = asyncHandler(async (req, res, _next) => {
    const productData = req.body;
    const userRef = req.newVerifiedUser._id;

    const product = await adminProductService.createProduct(
      userRef,
      productData
    );

    res
      .status(StatusCodes.CREATED)
      .json(
        new ApiResponse(
          StatusCodes.CREATED,
          product,
          'success',
          'Product Added Successfully...'
        )
      );
  });
}

const adminProductController = new AdminProductController();
export default adminProductController;
