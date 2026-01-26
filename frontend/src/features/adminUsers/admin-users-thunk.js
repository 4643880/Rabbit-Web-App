import { createAsyncThunk } from '@reduxjs/toolkit';
import adminRepository from './admin-users-repository';

export const fetchUsers = createAsyncThunk(
  'admin/fetchUsers',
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

export const createUser = createAsyncThunk(
  'admin/createUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const data = await adminRepository.createUser({ email, password });
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not create user!';

      return rejectWithValue(message || 'Could not create user!');
    }
  }
);

export const updateUser = createAsyncThunk(
  'admin/updateUser',
  async ({ id, name, email, role }, { rejectWithValue }) => {
    try {
      const data = await adminRepository.updateUser({ id, name, email, role });
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not update user!';

      return rejectWithValue(message || 'Could not update user!');
    }
  }
);

export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async ({ id }, { rejectWithValue }) => {
    try {
      const data = await adminRepository.deleteUser({ id });
      return data;
    } catch (error) {
      // Axios error object
      const message =
        error.response?.data?.message ||
        error.message ||
        'Could not delete user!';

      return rejectWithValue(message || 'Could not delete user!');
    }
  }
);
