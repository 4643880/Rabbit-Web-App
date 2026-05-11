import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class CheckoutService {
  createCheckout = async ({
    checkoutItems,
    shippingAddress,
    paymentMethod,
    totalPrice,
    paymentDetails
  }) => {
    const response = await api.post(`${API_ENDPOINTS.CHECKOUT.CREATE}`, {
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      paymentDetails
    });
    return response;
  };

  updateCheckout = async ({
    id,
    checkoutItems,
    shippingAddress,
    paymentDetails,
    paymentStatus
  }) => {
    const response = await api.put(`${API_ENDPOINTS.CHECKOUT.UPDATE(id)}`, {
      checkoutItems,
      shippingAddress,
      paymentDetails,
      paymentStatus
    });
    return response;
  };
  finalizeCheckout = async id => {
    const response = await api.put(`${API_ENDPOINTS.CHECKOUT.FINALIZE(id)}`);
    return response;
  };
}

const checkoutService = new CheckoutService();
export default checkoutService;
