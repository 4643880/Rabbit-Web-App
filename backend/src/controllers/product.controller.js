import StatusCodes from '../constants/status_codes.js';
import productService from '../services/product.service.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

const createProduct = asyncHandler(async (req, res, _next) => {
  const {
    name,
    description,
    price,
    discountPrice,
    countInStock,
    sku,
    category,
    brand,
    sizes,
    colors,
    collections,
    material,
    gender,
    images,
    isFeatured,
    isPublished,
    tags,
    dimensions,
    weight
  } = req.body;

  const userRef = req.newVerifiedUser._id;

  const product = await productService.createProduct({
    name,
    description,
    price,
    discountPrice,
    countInStock,
    sku,
    category,
    brand,
    sizes,
    colors,
    collections,
    material,
    gender,
    images,
    isFeatured,
    isPublished,
    tags,
    userRef,
    dimensions,
    weight
  });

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

export { createProduct };
