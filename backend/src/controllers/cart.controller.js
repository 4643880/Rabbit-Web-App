import StatusCodes from '../constants/status_codes.js';
import cartService from '../services/cart.service.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class CartController {
  mergeLocalCart = asyncHandler(async (req, res, _next) => {
    const newVerifiedUserId = req.newVerifiedUser._id;

    const cart = await cartService.mergeLocalCart(req.body, newVerifiedUserId);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          cart,
          'success',
          'Cart Merged Successfully!'
        )
      );
  });

  mergeCart = asyncHandler(async (req, res, _next) => {
    const newVerifiedUserId = req.newVerifiedUser._id;

    const cart = await cartService.mergeCart(req.body, newVerifiedUserId);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          cart,
          'success',
          'Cart Merged Successfully!'
        )
      );
  });

  getCartItems = asyncHandler(async (req, res, _next) => {
    const cart = await cartService.getCartItems(req.query);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          cart,
          'success',
          'Cart Items fetched successfully!'
        )
      );
  });

  deleteCart = asyncHandler(async (req, res, _next) => {
    const cart = await cartService.deleteCart(req.body);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          cart,
          'success',
          'Item removed successfully from the Cart!'
        )
      );
  });

  updateCart = asyncHandler(async (req, res, _next) => {
    const cart = await cartService.updateCart(req.body);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          cart,
          'success',
          'Item Update in the Cart Successfully!'
        )
      );
  });

  addToCart = asyncHandler(async (req, res, _next) => {
    const cart = await cartService.addToCart(req.body);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          cart,
          'success',
          'Item Added to Cart Successfully!'
        )
      );
  });
}

const cartController = new CartController();
export default cartController;
