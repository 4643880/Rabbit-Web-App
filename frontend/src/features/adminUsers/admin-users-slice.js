import { createSlice } from '@reduxjs/toolkit';
import {
  createUser,
  deleteUser,
  fetchUsers,
  updateUser
} from './admin-users-thunk';

const initialState = {
  users: [],
  loading: false,
  error: null
};

const adminUsersSlice = createSlice({
  name: 'adminUsers',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // Fetch Users
      .addCase(fetchUsers.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch users!';
      })
      // Update User
      .addCase(updateUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        const updatedUser = action.payload;
        const userIdx = state.users.findIndex(
          eachUser => eachUser._id == updatedUser._id
        );

        if (userIdx !== -1) {
          state.users[userIdx] = updatedUser;
        }
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not update user!';
      })
      // Delete User
      .addCase(deleteUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter(
          eachUser => eachUser._id !== action.payload._id
        );
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not delete user!';
      })
      // Create User
      .addCase(createUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload.user);
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not create user!';
      });
  }
});

export const actions = adminUsersSlice.actions;
export default adminUsersSlice.reducer;
