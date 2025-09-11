const { default: StatusCodes } = require('../constants/status_codes');
const { default: checkoutService } = require('../services/checkout.service');
const { default: ApiResponse } = require('../utils/api_response_handler');
const { default: asyncHandler } = require('../utils/async_handler');

class CheckoutController {
  createCheckout = asyncHandler(async (req, res, _next) => {
    const newVerifiedUserId = req.newVerifiedUserId._id;

    const checkout = await checkoutService.createCheckout(
      req.body,
      newVerifiedUserId
    );

    res
      .status(StatusCodes.CREATED)
      .json(
        new ApiResponse(
          StatusCodes.CREATED,
          checkout,
          'success',
          'Checkout Created Successfully!'
        )
      );
  });
}

const checkoutController = new CheckoutController();

export default checkoutController;
