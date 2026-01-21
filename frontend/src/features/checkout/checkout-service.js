import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class CheckoutService {
  createCheckout = async ({
    checkoutItems,
    shippingAddress,
    paymentMethod,
    totalPrice
  }) => {
    const response = await api.post(`${API_ENDPOINTS.CHECKOUT.CREATE}`, {
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice
    });
    return response;
  };
}

const checkoutService = new CheckoutService();
export default checkoutService;
