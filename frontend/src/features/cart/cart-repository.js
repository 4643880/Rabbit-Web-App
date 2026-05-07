import cartService from './cart-service';

class CartRepository {
  async fetchCartItemsListById({ userId, guestId }) {
    const response = await cartService.fetchCartItemsListById({
      userId,
      guestId
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch cart items!');
    }

    return response.data;
  }

  async addItemToCart({ productId, size, color, quantity, guestId, userId }) {
    const response = await cartService.addItemToCart({
      productId,
      size,
      color,
      quantity,
      guestId,
      userId
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch cart items!');
    }

    return response.data;
  }

  async updateQuantity({ productId, quantity, guestId, userId }) {
    const response = await cartService.updateQuantity({
      productId,
      quantity,
      guestId,
      userId
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not fetch cart items!');
    }

    return response.data;
  }

  async removeItemFromCart({ productId, color, size, guestId, userId }) {
    const response = await cartService.removeItemFromCart({
      productId,
      color,
      size,
      guestId,
      userId
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(payload?.message || 'Could not delete item from cart!');
    }

    return response.data;
  }

  async mergeGuestCartIntoUserCart({ guestId, userId }) {
    const response = await cartService.mergeGuestCartIntoUserCart({
      guestId,
      userId
    });

    const payload = response.data;

    if (!payload || !payload.success) {
      throw new Error(
        payload?.message || 'Could not merge guest cart into user cart!'
      );
    }

    return response.data;
  }
}

const cartRepository = new CartRepository();
export default cartRepository;
