import { createAsyncThunk } from '@reduxjs/toolkit';
import productRepository from '../../repositories/product-repository';

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (productFilters, { rejectWithValue }) => {
    try {
      const data = productRepository.fetchProducts(productFilters);
      return data;
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch Products!';

      return rejectWithValue(message || 'Could not fetch Products!');
    }
  }
);

export const fetchSingleProductById = createAsyncThunk(
  'products/fetchSingleProductById',
  async (productId, { rejectWithValue }) => {
    try {
      const data = productRepository.fetchSingleProductById(productId);
      return data;
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch Product!';

      return rejectWithValue(message || 'Could not fetch Product!');
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ productId, productData }, { rejectWithValue }) => {
    try {
      const data = productRepository.updateProduct(productId, productData);
      return data;
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch Product!';

      return rejectWithValue(message || 'Could not fetch Product!');
    }
  }
);
