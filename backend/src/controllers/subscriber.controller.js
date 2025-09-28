import StatusCodes from '../constants/status_codes.js';
import subscriberService from '../services/subscriber.service.js';
import ApiResponse from '../utils/api_response_handler.js';
import asyncHandler from '../utils/async_handler.js';

class SubscriberController {
  subscribeNewsletter = asyncHandler(async (req, res, _next) => {
    const email = req.body.email;

    const subscriber = await subscriberService.subscribeNewsletter(email);

    res
      .status(StatusCodes.CREATED)
      .json(
        new ApiResponse(
          StatusCodes.CREATED,
          subscriber,
          'success',
          'Successfully subscribed to the newsletter!'
        )
      );
  });
}

const subscriberController = new SubscriberController();
export default subscriberController;
