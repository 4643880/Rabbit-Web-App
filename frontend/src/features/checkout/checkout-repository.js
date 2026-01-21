import checkoutService from './checkout-service';

class CheckoutRepository {
  async createCheckout({
    checkoutItems,
    shippingAddress,
    paymentMethod,
    totalPrice
  }) {
    const response = await checkoutService.createCheckout({
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not create Checkout!');
    }

    return response.data;
  }
}

const checkoutRepository = new CheckoutRepository();
export default checkoutRepository;
