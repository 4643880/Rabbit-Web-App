import authRepository from '../../repositories/auth-repository';
import { createAsyncThunk } from '@reduxjs/toolkit';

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

export const generateNewGuestId = createAsyncThunk(
  'auth/generateNewGuestId',
  async (_, { rejectWithValue }) => {
    try {
      return await authRepository.generateGuestId();
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to generate guest ID');
    }
  }
);

export const logoutUser = createAsyncThunk(
  'auth/logoutUser',
  async (_, { rejectWithValue }) => {
    try {
      await authRepository.logout();
      return authRepository.generateGuestId();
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
