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
}

const cartRepository = new CartRepository();
export default cartRepository;
