import Checkout from '../models/checkout.model';

class CheckoutRepository {
  async updateFinalize(getCheckout) {
    getCheckout.isFinalized = true;
    getCheckout.finalizedAt = new Date();
    return await getCheckout.save();
  }

  async createCheckout(getData) {
    return await Checkout.create(getData);
  }

  async findCheckoutById(getCheckoutId) {
    return await Checkout.findById(getCheckoutId);
  }

  async updatePaymentStatus(getCheckout, getPaymentStatus, getPaymentDetails) {
    if (getPaymentStatus === 'completed') {
      getCheckout.isPaid = true;
      getCheckout.paidAt = new Date();
      getCheckout.paymentStatus = 'completed';
      getCheckout.paymentDetails = getPaymentDetails;
    } else {
      getCheckout.isPaid = false;
      getCheckout.paymentStatus = getPaymentStatus;
    }

    return await getCheckout.save();
  }
}

const checkoutRepository = new CheckoutRepository();
export default checkoutRepository;
