import StatusCodes from '../constants/status_codes.js';
import checkoutService from '../services/checkout.service.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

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

    const updatedCheckout = await checkoutService.updateCheckoutToPaid({
      checkoutId,
      paymentDetails,
      paymentStatus
    });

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
    const newVerifiedUserId = req.newVerifiedUser._id;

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
