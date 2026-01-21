import { createAsyncThunk } from '@reduxjs/toolkit';
import checkoutRepository from './checkout-repository';

export const createCheckout = createAsyncThunk(
  'checkout/createCheckout',
  async (
    { checkoutItems, shippingAddress, paymentMethod, totalPrice },
    { rejectWithValue }
  ) => {
    try {
      return await checkoutRepository.createCheckout({
        checkoutItems,
        shippingAddress,
        paymentMethod,
        totalPrice
      });
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not create checkout!';

      return rejectWithValue(message || 'Could not create checkout!');
    }
  }
);
