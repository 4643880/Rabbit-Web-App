import { API_ENDPOINTS } from '../../config/api-endpoints';
import api from '../../core/api-client';

class CartService {
  fetchCartItemsListById = async ({ userId, guestId }) => {
    const response = await api.get(`${API_ENDPOINTS.CART.LIST}`, {
      params: { userId, guestId }
    });
    return response;
  };

  addItemToCart = async ({
    productId,
    size,
    color,
    quantity,
    guestId,
    userId
  }) => {
    const response = await api.post(`${API_ENDPOINTS.CART.LIST}`, {
      productId,
      size,
      color,
      quantity,
      guestId,
      userId
    });
    return response;
  };

  updateQuantity = async ({ productId, quantity, guestId, userId }) => {
    const response = await api.put(`${API_ENDPOINTS.CART.LIST}`, {
      productId,
      quantity,
      guestId,
      userId
    });
    return response;
  };

  removeItemFromCart = async ({ productId, color, size, quantity, userId }) => {
    const response = await api.delete(`${API_ENDPOINTS.CART.LIST}`, {
      data: {
        productId,
        color,
        size,
        quantity,
        userId
      }
    });
    return response;
  };

  mergeGuestCartIntoUserCart = async ({ userId, items }) => {
    const response = await api.post(`${API_ENDPOINTS.CART.MERGE_LOCAL}`, {
      userId,
      items
    });
    return response;
  };
}

const cartService = new CartService();
export default cartService;
