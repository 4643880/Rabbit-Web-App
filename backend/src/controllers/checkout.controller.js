const { default: StatusCodes } = require('../constants/status_codes');
const { default: checkoutService } = require('../services/checkout.service');
const { default: ApiResponse } = require('../utils/api_response_handler');
const { default: asyncHandler } = require('../utils/async_handler');

class CheckoutController {
  finalizeCheckout = asyncHandler(async (req, res, _next) => {
    const checkoutId = req.params.id;

    const finalizedCheckout =
      await checkoutService.finalizeCheckout(checkoutId);

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          finalizedCheckout,
          'success',
          'Checkout finalized and order created successfully'
        )
      );
  });
  updateCheckoutToPaid = asyncHandler(async (req, res, _next) => {
    const checkoutId = req.params.id;
    const { paymentDetails, paymentStatus } = req.body;

    const updatedCheckout = await checkoutService.updateCheckoutToPaid(
      checkoutId,
      paymentDetails,
      paymentStatus
    );

    res
      .status(StatusCodes.OK)
      .json(
        new ApiResponse(
          StatusCodes.OK,
          updatedCheckout,
          'success',
          `Checkout marked as ${paymentStatus}`
        )
      );
  });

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
