import StatusCodes from '../constants/status_codes.js';
import subscriberRepository from '../repositories/subscriber.repository.js';
import ApiError from '../utils/api_error_handler.js';

class SubscriberService {
  async subscribeNewsletter(email) {
    const existing = await subscriberRepository.findSubscriberByEmail(email);

    if (existing) {
      throw new ApiError(
        StatusCodes.CONFLICT,
        'This email is already subscribed to the newsletter!'
      );
    }

    return await subscriberRepository.createSubscriber(email);
  }
}

const subscriberService = new SubscriberService();
export default subscriberService;
