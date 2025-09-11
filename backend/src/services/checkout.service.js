import checkoutRepository from '../repositories/checkout.repository';

class CheckoutService {
  async createCheckout(getData, newVerifiedUserId) {
    const { checkoutItems, shippingAddress, paymentMethod, totalPrice } =
      getData;

    const checkoutData = {
      userRef: newVerifiedUserId,
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      isPaid: false,
      paymentStatus: 'pending'
    };

    const checkout = await checkoutRepository.createCheckout(checkoutData);
    return checkout;
  }
}

const checkoutService = new CheckoutService();
export default checkoutService;
