import { STORAGE_KEYS } from '../../core/storage-keys';
import authRepository from './auth-repository';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { getOrCreateGuestId } from './auth-utils';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (userData, { rejectWithValue }) => {
    try {
      const data = await authRepository.login(userData);
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message || error.message || 'Login failed';
      return rejectWithValue(message || 'Login failed');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await authRepository.logout();

      return getOrCreateGuestId();
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to logout!');
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      const data = await authRepository.register(userData);
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message || error.message || 'Register failed';

      return rejectWithValue(message || 'Register failed');
    }
  }
);
