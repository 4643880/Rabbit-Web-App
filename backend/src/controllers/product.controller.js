import StatusCodes from '../constants/status_codes.js';
import productService from '../services/product.service.js';
import ApiError from '../utils/api_error_handler.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

const updateProduct = asyncHandler(async (req, res, _next) => {
  const id = req.params.id;
  const data = req.body;

  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, 'Product ID is required.');
  }

  const fetchedProduct = await productService.updateProduct(id, data);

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

const createProduct = asyncHandler(async (req, res, _next) => {
  const productData = req.body;
  const userRef = req.newVerifiedUser._id;

  const product = await productService.createProduct(userRef, productData);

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

export { createProduct, updateProduct };
