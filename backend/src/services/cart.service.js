import StatusCodes from '../constants/status_codes.js';
import cartRepository from '../repositories/cart.repository.js';
import ApiError from '../utils/api_error_handler.js';

class CartService {
  async updateCart(getData) {
    const { productId, quantity, guestId, userId } = getData;

    const existingCart = await cartRepository.findCart({ userId, guestId });

    if (!existingCart) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Could Not Find Cart!');
    }

    const product = existingCart.items.find(
      eachItem => eachItem.productId.toString() === productId
    );

    if (!product) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Product not found in cart!');
    }

    return await cartRepository.updateQtyAndPrice(
      existingCart,
      quantity,
      product
    );
  }

  async addToCart(getCartData) {
    const { productId, size, color, quantity, guestId, userId } = getCartData;

    if (!productId) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Product ID is required!');
    }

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
