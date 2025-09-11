import Checkout from '../models/checkout.model';

class CheckoutRepository {
  async createCheckout(getData) {
    return await Checkout.create(getData);
  }
}

const checkoutRepository = new CheckoutRepository();
export default checkoutRepository;
