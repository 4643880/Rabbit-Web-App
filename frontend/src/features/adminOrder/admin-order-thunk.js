import { createAsyncThunk } from '@reduxjs/toolkit';
import adminOrderRepository from './admin-order-repository';

export const fetchAllOrders = createAsyncThunk(
  'admin/fetchAllOrders',
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminOrderRepository.fetchAllOrders();
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch admin orders!';

      return rejectWithValue(message || 'Could not fetch admin orders!');
    }
  }
);

export const updateOrderDeliveryStatus = createAsyncThunk(
  'admin/updateOrderDeliveryStatus',
  async ({ id, orderStatus }, { rejectWithValue }) => {
    try {
      const data = await adminOrderRepository.updateOrderDeliveryStatus({
        id,
        orderStatus
      });
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch update order delivery status!';

      return rejectWithValue(
        message || 'Could not fetch update order delivery status!'
      );
    }
  }
);
