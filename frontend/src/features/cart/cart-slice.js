import { createSlice } from '@reduxjs/toolkit';
import { loadCartFromLocalStorage, saveCartToLocalStorage } from './cart-utils';
import { removeItem } from '../../utils/storage';
import { STORAGE_KEYS } from '../../core/storage-keys';
import { fetchCartItemsListById } from './cart-thunk';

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
      state.cart = { products: [] };
      removeItem(STORAGE_KEYS.CART);
    }
  },
  extraReducers: builder => {
    // Fetch Cart Items List
    builder.addCase(fetchCartItemsListById.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCartItemsListById.fulfilled, (state, action) => {
      state.loading = false;
      state.cart = action.payload;
      saveCartToLocalStorage(action.payload);
    });
    builder.addCase(fetchCartItemsListById.error, (state, action) => {
      state.loading = false;
      state.error =
        action.payload ||
        action.error.message ||
        'Something went wrong, could not fetch cart items!';
    });
  }
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
