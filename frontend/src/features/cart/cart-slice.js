import { createSlice } from '@reduxjs/toolkit';
import {
  calculateCartTotals,
  loadCartFromLocalStorage,
  saveCartToLocalStorage
} from './cart-utils';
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
  loading: false,
  error: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    clearCart: state => {
      state.cart = {
        status: 'success',
        statusCode: 200,
        success: true,
        message: 'Cart loaded from local storage',
        data: {
          items: [],
          totalItems: 0,
          totalPrice: 0
        }
      };
      removeItem(STORAGE_KEYS.CART);
    },
    setCart: (state, action) => {
      state.cart = action.payload;
      saveCartToLocalStorage(state.cart);
    },
    addToCartLocal: (state, action) => {
      const item = action.payload;
      const items = state?.cart?.data?.items;

      const existing = items?.find(
        p =>
          p.productId === item.productId &&
          p.color === item.color &&
          p.size === item.size
      );

      if (existing) {
        existing.quantity += item.quantity;
      } else {
        state.cart?.data?.items?.push(item);
      }

      // FIX: always recalc AFTER mutation
      const totals = calculateCartTotals(items);

      state.cart.data.totalItems = totals.totalItems;
      state.cart.data.totalPrice = totals.totalPrice;

      saveCartToLocalStorage(state.cart);
    },

    updateQuantityLocal: (state, action) => {
      const { productId, color, size, quantity } = action.payload;

      const item = state?.cart?.data?.items?.find(
        p => p.productId === productId && p.color === color && p.size === size
      );

      if (item) {
        item.quantity = quantity; // Nayi quantity set kar dein
      }

      const totals = calculateCartTotals(state.cart.data.items);

      state.cart.data.totalItems = totals.totalItems;
      state.cart.data.totalPrice = totals.totalPrice;

      saveCartToLocalStorage(state.cart);
    },

    removeItemLocal: (state, action) => {
      const { productId, color, size } = action.payload;

      // Filter use karke us item ko nikal dein
      state.cart.data.items = state?.cart?.data?.items?.filter(
        p =>
          !(p.productId === productId && p.color === color && p.size === size)
      );

      const totals = calculateCartTotals(state.cart.data.items);

      state.cart.data.totalItems = totals.totalItems;
      state.cart.data.totalPrice = totals.totalPrice;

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

        // Recalculate locally
        const items = state?.cart?.data?.items;

        const totals = calculateCartTotals(items);

        state.cart.data.totalItems = totals.totalItems;
        state.cart.data.totalPrice = totals.totalPrice;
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

export const {
  clearCart,
  addToCartLocal,
  removeItemLocal,
  updateQuantityLocal,
  setCart
} = cartSlice.actions;
export default cartSlice.reducer;
