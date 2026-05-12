import { createAsyncThunk } from '@reduxjs/toolkit';
import adminProductRepository from './admin-product-repository';

export const uploadProductImage = createAsyncThunk(
  'admin/uploadImage',
  async (formData, { rejectWithValue }) => {
    try {
      const data = await adminProductRepository.uploadImage(formData);
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || error.message || 'Upload failed'
      );
    }
  }
);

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

export const createProduct = createAsyncThunk(
  'admin/createProduct',
  async (
    {
      name,
      description,
      price,
      discountPrice,
      countInStock,
      sku,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
      isFeatured,
      isPublished,
      tags,
      dimensions,
      weight
    },
    { rejectWithValue }
  ) => {
    try {
      const data = await adminProductRepository.createProduct({
        name,
        description,
        price,
        discountPrice,
        countInStock,
        sku,
        category,
        brand,
        sizes,
        colors,
        collections,
        material,
        gender,
        images,
        isFeatured,
        isPublished,
        tags,
        dimensions,
        weight
      });
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not create product!';

      return rejectWithValue(message || 'Could not create product!');
    }
  }
);

export const updateAdminProduct = createAsyncThunk(
  'admin/updateProduct',
  async (
    {
      id,
      name,
      description,
      price,
      discountPrice,
      countInStock,
      sku,
      category,
      brand,
      sizes,
      colors,
      collections,
      material,
      gender,
      images,
      isFeatured,
      isPublished,
      tags,
      dimensions,
      weight
    },
    { rejectWithValue }
  ) => {
    try {
      const data = await adminProductRepository.updateAdminProduct({
        id,
        name,
        description,
        price,
        discountPrice,
        countInStock,
        sku,
        category,
        brand,
        sizes,
        colors,
        collections,
        material,
        gender,
        images,
        isFeatured,
        isPublished,
        tags,
        dimensions,
        weight
      });
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not update product!';

      return rejectWithValue(message || 'Could not update product!');
    }
  }
);

export const deleteProduct = createAsyncThunk(
  'admin/deleteProduct',
  async ({ id }, { rejectWithValue }) => {
    try {
      const data = await adminProductRepository.deleteProduct({
        id
      });
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not delete product!';

      return rejectWithValue(message || 'Could not delete product!');
    }
  }
);
