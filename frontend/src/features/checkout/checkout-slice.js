import { createSlice } from '@reduxjs/toolkit';
import { createCheckout } from './checkout-thunk';

const initialState = {
  checkout: null,
  loading: false,
  error: null
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // Create checkout
      .addCase(createCheckout.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCheckout.fulfilled, (state, action) => {
        state.loading = false;
        state.checkout = action.payload;
      })
      .addCase(createCheckout.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not create checkout!';
      });
  }
});

export const actions = checkoutSlice.actions;
export default checkoutSlice.reducer;
