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

export const addItemToCart = createAsyncThunk(
  'cart/addItemToCart',
  async (
    { productId, size, color, quantity, guestId, userId },
    { rejectWithValue }
  ) => {
    try {
      return await cartRepository.addItemToCart({
        productId,
        size,
        color,
        quantity,
        guestId,
        userId
      });
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not add Item in cart!';

      return rejectWithValue(message || 'Could not add Item in cart!');
    }
  }
);

export const updateQuantity = createAsyncThunk(
  'cart/updateQuantity',
  async ({ productId, quantity, guestId, userId }, { rejectWithValue }) => {
    try {
      return await cartRepository.updateQuantity({
        productId,
        quantity,
        guestId,
        userId
      });
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could update quantity in cart!';

      return rejectWithValue(message || 'Could not update quantity in cart!');
    }
  }
);

export const removeItemFromCart = createAsyncThunk(
  'cart/removeItemFromCart',
  async ({ productId, color, size, guestId, userId }, { rejectWithValue }) => {
    try {
      return await cartRepository.removeItemFromCart({
        productId,
        color,
        size,
        guestId,
        userId
      });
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

export const mergeGuestCartIntoUserCart = createAsyncThunk(
  'cart/mergeGuestCartIntoUserCart',
  async ({ guestId, userId }, { rejectWithValue }) => {
    try {
      return await cartRepository.mergeGuestCartIntoUserCart({
        guestId,
        userId
      });
    } catch (error) {
      // Axios Error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not merge guest cart into cart!';

      return rejectWithValue(
        message || 'Could not merge guest cart into cart!'
      );
    }
  }
);
