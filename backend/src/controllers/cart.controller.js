import StatusCodes from '../constants/status_codes';
import cartService from '../services/cart.service';
import ApiResponse from '../utils/api_response_handler';
import asyncHandler from '../utils/async_handler';

class CartController {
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
