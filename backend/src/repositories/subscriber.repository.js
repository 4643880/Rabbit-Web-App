import Subscriber from '../models/subscriber.model.js';

class SubscriberRepository {
  async createSubscriber(email) {
    const subscriber = new Subscriber({ email });
    return await subscriber.save();
  }

  async findSubscriberByEmail(email) {
    return await Subscriber.findOne({ email });
  }
}

const subscriberRepository = new SubscriberRepository();
export default subscriberRepository;
