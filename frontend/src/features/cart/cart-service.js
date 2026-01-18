import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class CartService {
  fetchCartItemsListById = async ({ userId, guestId }) => {
    const response = await api.get(`${API_ENDPOINTS.CART.LIST}`, {
      params: { userId, guestId }
    });
    return response;
  };
}

const cartService = new CartService();
export default cartService;
