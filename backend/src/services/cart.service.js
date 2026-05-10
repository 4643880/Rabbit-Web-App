// @ts-nocheck
import StatusCodes from '../constants/status_codes.js';
import Cart from '../models/cart.model.js';
import cartRepository from '../repositories/cart.repository.js';
import ApiError from '../utils/api_error_handler.js';

class CartService {
  async mergeLocalCart(getData, newVerifiedUserId) {
    const { items } = getData;

    let userCart = await cartRepository.findCart({
      userId: newVerifiedUserId
    });

    // create cart if not exists
    if (!userCart) {
      userCart = new Cart({
        userRef: newVerifiedUserId,
        items: []
      });
    }

    items.forEach(localItem => {
      const matchedIdx = userCart.items.findIndex(
        item =>
          item.productId.toString() === localItem.productId &&
          item.size === localItem.size &&
          item.color === localItem.color
      );

      if (matchedIdx !== -1) {
        userCart.items[matchedIdx].quantity += localItem.quantity;
      } else {
        userCart.items.push({
          ...localItem,
          productId: localItem.productId
        });
      }
    });

    // IMPORTANT: safe calculations
    const totalItems = userCart.items.reduce(
      (sum, item) => sum + Number(item.quantity || 0),
      0
    );

    const totalPrice = userCart.items.reduce((sum, item) => {
      const price = Number(item.price || 0);
      const qty = Number(item.quantity || 0);
      return sum + price * qty;
    }, 0);

    userCart.totalItems = totalItems;
    userCart.totalPrice = totalPrice;

    await cartRepository.saveCart(userCart);

    return userCart;
  }

  async mergeCart(getData, newVerifiedUserId) {
    const { guestId } = getData;

    const guestCart = await cartRepository.findCart({ guestId });
    const userCart = await cartRepository.findCart({
      userId: newVerifiedUserId
    });

    if (!guestCart || guestCart.items.length === 0) {
      throw new ApiError(StatusCodes.BAD_REQUEST, 'Guest Cart is empty!');
    }

    if (userCart) {
      // Merge with Guest Cart
      guestCart.items.forEach(guestProduct => {
        const matchedItemIdx = userCart.items.findIndex(
          eachItem =>
            eachItem.productId.toString() ==
              guestProduct.productId.toString() &&
            eachItem.size == guestProduct.size &&
            eachItem.color == guestProduct.color
        );

        if (matchedItemIdx != -1) {
          // Item exists in the userCart so update just quantity
          userCart.items[matchedItemIdx].quantity += guestProduct.quantity;
        } else {
          // Add the item of guestCart in the userCart
          userCart.items.push(guestProduct);
        }
      });

      userCart.totalPrice = userCart.items.reduce(
        (total, eachItem) => total + eachItem.price * eachItem.quantity,
        0
      );

      await cartRepository.saveCart(userCart);

      // After merging both carts, delete guest Cart
      await cartRepository.deleteCart(guestCart);

      return userCart;
    } else {
      // User has not existing cart
      guestCart.userRef = newVerifiedUserId;
      guestCart.guestId = null;

      await cartRepository.saveCart(guestCart);

      return guestCart;
    }
  }

  async getCartItems(getData) {
    const { guestId, userId } = getData;

    const guestCart = guestId
      ? await cartRepository.findCartByGuestId(guestId)
      : null;

    const userCart = userId
      ? await cartRepository.findCartByUserId(userId)
      : null;

    const cart = userCart || guestCart;

    // Return empty cart instead of throwing
    if (!cart) {
      return {
        items: [],
        totalItems: 0,
        totalPrice: 0
      };
    }

    return cart;
  }
  async deleteCart(getData) {
    const { productId, color, size, guestId, userId } = getData;

    const existingCart = await cartRepository.findCart({ userId, guestId });

    if (!existingCart) {
      throw new ApiError(
        StatusCodes.NOT_FOUND,
        'Could Not Find Cart with given ID!'
      );
    }

    const itemIdx = existingCart.items.findIndex(
      eachItem =>
        eachItem.productId.toString() === productId &&
        eachItem.color == color &&
        eachItem.size == size
    );

    if (itemIdx === -1) {
      throw new ApiError(StatusCodes.NOT_FOUND, 'Product not found in cart!');
    }

    return await cartRepository.removeItemFromCart(existingCart, itemIdx);
  }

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

    const newQuantity = product.quantity + quantity; // prev was 4 new is -5

    if (newQuantity < 1) {
      throw new ApiError(
        StatusCodes.BAD_REQUEST,
        'Quantity cannot be less than 1'
      );
    } else {
      product.quantity = newQuantity;
    }

    return await cartRepository.updateQtyAndPrice(existingCart);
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
