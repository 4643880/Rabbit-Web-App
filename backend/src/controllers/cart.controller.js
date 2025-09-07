import StatusCodes from '../constants/status_codes.js';
import cartService from '../services/cart.service.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class CartController {
  updateCart = asyncHandler(async (req, res, _next) => {
    const cart = await cartService.updateCart(req.body);

    res
      .status(StatusCodes.CREATED)
      .json(
        new ApiResponse(
          StatusCodes.CREATED,
          cart,
          'success',
          'Item Update in the Cart Successfully!'
        )
      );
  });

  addToCart = asyncHandler(async (req, res, _next) => {
    const cart = await cartService.addToCart(req.body);

    res
      .status(StatusCodes.CREATED)
      .json(
        new ApiResponse(
          StatusCodes.CREATED,
          cart,
          'success',
          'Item Added to Cart Successfully!'
        )
      );
  });
}

const cartController = new CartController();
export default cartController;
