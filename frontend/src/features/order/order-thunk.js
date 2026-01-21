import { createAsyncThunk } from '@reduxjs/toolkit';
import ordersRepository from './order-repository';

export const fetchOrders = createAsyncThunk(
  'order/fetchOrders',
  async (_, { rejectWithValue }) => {
    try {
      return await ordersRepository.fetchOrders();
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch orders!';

      return rejectWithValue(message || 'Could not fetch orders!');
    }
  }
);
