import { createAsyncThunk } from '@reduxjs/toolkit';
import adminProductRepository from './admin-product-repository';

export const getAllProducts = createAsyncThunk(
  'admin/getAllProducts',
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminProductRepository.getAllProducts();
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch admin products!';

      return rejectWithValue(message || 'Could not fetch admin products!');
    }
  }
);
