import { createSlice } from '@reduxjs/toolkit';
import {
  loginUser,
  logoutUser,
  registerUser,
  generateNewGuestId
} from './auth-thunk';
import { getItem } from '../../utils/storage';
import { STORAGE_KEYS } from '../../core/storage-keys';

const initialState = {
  myUser: getItem(STORAGE_KEYS.USER),
  guestId: getItem('guestId') || `_guest_${Date.now()}`,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state) => {
      state.myUser = state.payload;
    }
  },
  extraReducers: builder => {
    builder
      // Login
      .addCase(loginUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.myUser = action.payload.user;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not login!';
      })

      // register
      .addCase(registerUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.myUser = action.payload.user;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not register!';
      })

      // Generate guest id
      .addCase(generateNewGuestId.fulfilled, (state, action) => {
        state.guestId = action.payload;
      })

      // logout
      .addCase(logoutUser.fulfilled, (state, action) => {
        state.myUser = null;
        state.guestId = action.payload;
      });
  }
});

export const authActions = authSlice.actions;
export default authSlice.reducer;
