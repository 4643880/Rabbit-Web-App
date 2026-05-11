import { createAsyncThunk } from '@reduxjs/toolkit';
import checkoutRepository from './checkout-repository';

export const createCheckout = createAsyncThunk(
  'checkout/createCheckout',
  async (
    {
      checkoutItems,
      shippingAddress,
      paymentMethod,
      totalPrice,
      paymentDetails
    },
    { rejectWithValue }
  ) => {
    try {
      return await checkoutRepository.createCheckout({
        checkoutItems,
        shippingAddress,
        paymentMethod,
        totalPrice,
        paymentDetails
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

export const updateCheckout = createAsyncThunk(
  'checkout/updateCheckout',
  async (
    { id, checkoutItems, shippingAddress, paymentDetails, paymentStatus },
    { rejectWithValue }
  ) => {
    try {
      return await checkoutRepository.updateCheckout({
        id,
        checkoutItems,
        shippingAddress,
        paymentDetails,
        paymentStatus
      });
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not update checkout!';

      return rejectWithValue(message || 'Could not update checkout!');
    }
  }
);

export const finalizeCheckout = createAsyncThunk(
  'checkout/finalizeCheckout',
  async (id, { rejectWithValue }) => {
    try {
      return await checkoutRepository.finalizeCheckout(id);
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not finalize checkout!';

      return rejectWithValue(message || 'Could not finalize checkout!');
    }
  }
);
