import StatusCodes from '../constants/status_codes';
import cartRepository from '../repositories/cart.repository';
import ApiError from '../utils/api_error_handler';

class CartService {
  async addToCart(getCartData) {
    const { productId, size, color, quantity, guestId, userId } = getCartData;

    const fetchedProduct = await cartRepository.getProductById(productId);

    if (!fetchedProduct) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'Product not found with given Product ID!'
      );
    }

    // Find existing cart
    let cart = await cartRepository.findCart({ userId, guestId });

    if (!cart) {
      cart = await cartRepository.createNewCart(userId, guestId);
    }

    return await cartRepository.addItemToCart(cart, fetchedProduct, {
      quantity,
      size,
      color
    });
  }
}

const cartService = new CartService();
export default cartService;
