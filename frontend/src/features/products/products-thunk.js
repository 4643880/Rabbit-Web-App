import { createAsyncThunk } from '@reduxjs/toolkit';
import productRepository from './product-repository';

export const uploadProduct = createAsyncThunk(
  'products/uploadProduct',
  async (formData, { rejectWithValue }) => {
    try {
      const data = await productRepository.uploadProduct(formData);
      return data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not upload product!';

      return rejectWithValue(message);
    }
  }
);

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (productFilters, { rejectWithValue }) => {
    try {
      const data = await productRepository.fetchProducts(productFilters);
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
      const data = await productRepository.fetchSingleProductById(productId);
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

export const fetchSimilarProducts = createAsyncThunk(
  'products/fetchSimilarProducts',
  async (productId, { rejectWithValue }) => {
    try {
      const data = await productRepository.fetchSimilarProducts(productId);
      return data;
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch similar Products!';

      return rejectWithValue(message || 'Could not fetch Product!');
    }
  }
);

export const updateProduct = createAsyncThunk(
  'products/updateProduct',
  async ({ productId, productData }, { rejectWithValue }) => {
    try {
      const data = await productRepository.updateProduct(
        productId,
        productData
      );
      return data;
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not update Product!';

      return rejectWithValue(message || 'Could not update Product!');
    }
  }
);

export const fetchNewArrivals = createAsyncThunk(
  'products/fetchNewArrivals',
  async (_, { rejectWithValue }) => {
    try {
      const data = await productRepository.fetchNewArrivals();
      return data;
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch new arrivals!';

      return rejectWithValue(message || 'Could not fetch new arrivals!');
    }
  }
);

export const fetchBestSeller = createAsyncThunk(
  'products/fetchBestSeller',
  async (_, { rejectWithValue }) => {
    try {
      const data = await productRepository.fetchBestSeller();
      return data;
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch best seller!';

      return rejectWithValue(message || 'Could not fetch best seller!');
    }
  }
);
