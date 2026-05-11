import { createSlice } from '@reduxjs/toolkit';
import {
  createCheckout,
  finalizeCheckout,
  updateCheckout
} from './checkout-thunk';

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
      })
      // Update checkout
      .addCase(updateCheckout.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCheckout.fulfilled, state => {
        state.loading = false;
      })
      .addCase(updateCheckout.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not update checkout!';
      })
      // Finalize checkout
      .addCase(finalizeCheckout.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(finalizeCheckout.fulfilled, state => {
        state.loading = false;
      })
      .addCase(finalizeCheckout.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not update checkout!';
      });
  }
});

export const actions = checkoutSlice.actions;
export default checkoutSlice.reducer;
