import StatusCodes from '../constants/status_codes.js';
import productService from '../services/product.service.js';
import ApiError from '../utils/api_error_handler.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

const getSimilarProducts = asyncHandler(async (req, res, _next) => {
  const id = req.params.id;

  const similarProducts = await productService.getSimilarProducts(id);

  res
    .status(StatusCodes.OK)
    .json(
      new ApiResponse(
        StatusCodes.OK,
        similarProducts,
        'success',
        'Similar Products fetched successfully!'
      )
    );
});

const getNewArrivals = asyncHandler(async (req, res, _next) => {
  const newArrivals = await productService.getNewArrivals();

  res
    .status(StatusCodes.OK)
    .json(
      new ApiResponse(
        StatusCodes.OK,
        newArrivals,
        'success',
        'New Arrivals fetched successfully!'
      )
    );
});

const getBestSeller = asyncHandler(async (_req, res, _next) => {
  const bestSeller = await productService.getBestSeller();

  res
    .status(StatusCodes.OK)
    .json(
      new ApiResponse(
        StatusCodes.OK,
        bestSeller,
        'success',
        'Best seller fetched successfully!'
      )
    );
});

const getProduct = asyncHandler(async (req, res, _next) => {
  const id = req.params.id;
  const product = await productService.getProduct(id);

  res
    .status(StatusCodes.OK)
    .json(
      new ApiResponse(
        StatusCodes.OK,
        product,
        'success',
        'Product fetched successfully!'
      )
    );
});

const getAllProducts = asyncHandler(async (req, res, _next) => {
  const products = await productService.getAllProducts(req.query);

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

const deleteProduct = asyncHandler(async (req, res, _next) => {
  const id = req.params.id;

  if (!id) {
    throw new ApiError(StatusCodes.BAD_REQUEST, 'Product ID is required.');
  }

  const deletedProduct = await productService.deleteProduct(id);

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

export {
  createProduct,
  updateProduct,
  deleteProduct,
  getAllProducts,
  getProduct,
  getSimilarProducts,
  getBestSeller,
  getNewArrivals
};
