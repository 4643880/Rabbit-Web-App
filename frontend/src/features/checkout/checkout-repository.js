import checkoutService from './checkout-service';

class CheckoutRepository {
  async createCheckout({
    checkoutItems,
    shippingAddress,
    paymentMethod,
    totalPrice,
    paymentDetails
  }) {
    const response = await checkoutService.createCheckout({
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      paymentDetails
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not create Checkout!');
    }

    return response.data;
  }

  async updateCheckout({
    id,
    checkoutItems,
    shippingAddress,
    paymentDetails,
    paymentStatus
  }) {
    const response = await checkoutService.updateCheckout({
      id,
      checkoutItems,
      shippingAddress,
      paymentDetails,
      paymentStatus
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not update Checkout!');
    }

    return response.data;
  }
  async finalizeCheckout(id) {
    const response = await checkoutService.finalizeCheckout(id);

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not finalize Checkout!');
    }

    return response.data;
  }
}
const checkoutRepository = new CheckoutRepository();
export default checkoutRepository;
