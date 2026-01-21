import { createAsyncThunk } from '@reduxjs/toolkit';

export const createCheckout = createAsyncThunk(
  'checkout/createCheckout',
  async (checkoutData, { rejectWithValue }) => {
    try {
      //
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not delete item from cart!';

      return rejectWithValue(message || 'Could not delete item from cart!');
    }
  }
);
