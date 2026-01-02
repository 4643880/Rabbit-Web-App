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
        error.response?.data?.message || error.message || 'Register failed';
      return rejectWithValue(message || 'Login failed');
    }
  }
);

export const generateNewGuestId = createAsyncThunk(
  'auth/generateNewGuestId',
  async () => {
    return authRepository.generateGuestId();
  }
);

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  authRepository.logout();
  return authRepository.generateGuestId();
});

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
