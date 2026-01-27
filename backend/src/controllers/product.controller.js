import StatusCodes from '../constants/status_codes.js';
import productService from '../services/product.service.js';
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

export {
  getAllProducts,
  getProduct,
  getSimilarProducts,
  getBestSeller,
  getNewArrivals
};
