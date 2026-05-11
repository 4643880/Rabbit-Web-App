import Cart from '../models/cart.model.js';
import Product from '../models/product.model.js';

class CartRepository {
  async addItemToCart(cart, product, { quantity, size, color }) {
    // Find Existing Item in the cart
    const existingItem = cart.items.find(
      eachItem =>
        eachItem.productId.toString() === product._id.toString() &&
        eachItem.color === color &&
        eachItem.size === size
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      const newItem = {
        productId: product._id,
        name: product.name,
        price: product.price,
        image: product.images?.[0]?.url || null,
        quantity,
        size,
        color
      };
      cart.items.push(newItem);
    }

    // Recalculate total price
    cart.totalPrice = cart.items.reduce(
      (total, eachItem) => (total += eachItem.price * eachItem.quantity),
      0
    );

    return await cart.save();
  }

  async findCart({ userId, guestId }) {
    if (userId) return await Cart.findOne({ userRef: userId }).select('-__v');
    if (guestId) return await Cart.findOne({ guestId }).select('-__v');
    return null;
  }

  async deleteCart(getExistingCart) {
    return await getExistingCart.deleteOne();
  }

  async saveCart(cart) {
    return await Cart.findByIdAndUpdate(cart._id, cart, {
      new: true,
      upsert: true
    });
  }

  async createNewCart(getUserId, getGuestId) {
    return await Cart.create({
      userRef: getUserId,
      guestId: getGuestId
        ? getGuestId
        : 'guest_' + new Date().getTime().toString()
    });
  }

  async findCartByUserId(getId) {
    return await Cart.findOne({ userRef: getId });
  }

  async findCartByGuestId(getGuestId) {
    return await Cart.findOne({ guestId: getGuestId });
  }

  async getProductById(getId) {
    return await Product.findById(getId);
  }

  async updateQtyAndPrice(getExistingCart) {
    getExistingCart.totalPrice = getExistingCart.items.reduce(
      (total, eachItem) => (total += eachItem.price * eachItem.quantity),
      0
    );

    return await getExistingCart.save();
  }

  async deleteCartById(getId) {
    return await Cart.findByIdAndDelete(getId);
  }

  async deleteCartByUserId(getUserId) {
    return await Cart.findOneAndDelete({ userRef: getUserId });
  }

  async removeItemFromCart(getExistingCart, itemIdx) {
    getExistingCart.items.splice(itemIdx, 1);

    getExistingCart.totalPrice = getExistingCart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    return await getExistingCart.save();
  }
}

const cartRepository = new CartRepository();
export default cartRepository;
