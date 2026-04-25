import { createSlice } from '@reduxjs/toolkit';
import { loadCartFromLocalStorage, saveCartToLocalStorage } from './cart-utils';
import { removeItem } from '../../utils/storage';
import { STORAGE_KEYS } from '../../core/storage-keys';
import {
  addItemToCart,
  fetchCartItemsListById,
  mergeGuestCartIntoUserCart,
  removeItemFromCart,
  updateQuantity
} from './cart-thunk';

const initialState = {
  cart: loadCartFromLocalStorage(),
  products: [],
  loading: false,
  error: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: state => {
      state.cart = { products: [] };
      removeItem(STORAGE_KEYS.CART);
    },

    addToCartLocal: (state, action) => {
      const item = action.payload;

      const existing = state.cart.products.find(
        p =>
          p.productId === item.productId &&
          p.color === item.color &&
          p.size === item.size
      );

      if (existing) {
        existing.quantity += item.quantity;
      } else {
        state.cart.products.push(item);
      }

      saveCartToLocalStorage(state.cart);
    }
  },
  extraReducers: builder => {
    builder
      // Fetch Cart Items List
      .addCase(fetchCartItemsListById.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCartItemsListById.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToLocalStorage(action.payload);
        state.products = action.payload.data.items;
      })
      .addCase(fetchCartItemsListById.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch cart items!';
      })
      // Add to Cart
      .addCase(addItemToCart.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addItemToCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToLocalStorage(action.payload);
      })
      .addCase(addItemToCart.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not add to cart!';
      })
      // Update to Cart
      .addCase(updateQuantity.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateQuantity.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToLocalStorage(action.payload);
      })
      .addCase(updateQuantity.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not update item quantity to cart!';
      })
      // Remove item from Cart
      .addCase(removeItemFromCart.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeItemFromCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToLocalStorage(action.payload);
      })
      .addCase(removeItemFromCart.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not remove item from cart!';
      })
      // Merge Cart
      .addCase(mergeGuestCartIntoUserCart.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(mergeGuestCartIntoUserCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
        saveCartToLocalStorage(action.payload);
      })
      .addCase(mergeGuestCartIntoUserCart.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, failed to merge cart!';
      });
  }
});

export const { clearCart, addToCartLocal } = cartSlice.actions;
export default cartSlice.reducer;
