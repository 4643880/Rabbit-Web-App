import { createAsyncThunk } from '@reduxjs/toolkit';
import adminRepository from './admin-users-repository';

export const fetchUsers = createAsyncThunk(
  'auth/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const data = await adminRepository.fetchUsers();
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not fetch users!';

      return rejectWithValue(message || 'Could not fetch users!');
    }
  }
);
