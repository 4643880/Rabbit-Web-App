import { createAsyncThunk } from '@reduxjs/toolkit';
import cartRepository from './cart-repository';

export const fetchCartItemsListById = createAsyncThunk(
  'cart/fetchCartItemsListById',
  async ({ userId, guestId }, { rejectWithValue }) => {
    try {
      return await cartRepository.fetchCartItemsListById({
        userId,
        guestId
      });
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch Product!';

      return rejectWithValue(message || 'Could not fetch Cart Items!');
    }
  }
);
