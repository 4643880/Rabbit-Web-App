import { createSlice } from '@reduxjs/toolkit';
import { loginUser, registerUser } from './auth-thunk';
import { getItem, removeItem, setItem } from '../../utils/storage';

const initialState = {
  myUser: getItem('userInfo'),
  guestId: getItem('guestId') || `_guest_${Date.now()}`,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: state => {
      state.myUser = null;

      state.guestId = `_guest_${Date.now()}`; // reset guest id on logout
      setItem('guestId', `_guest_${Date.now()}`); // save new guest on storage

      removeItem('userInfo');
      removeItem('token');
    },
    generateNewGuestId: state => {
      state.guestId = `_guest_${Date.now()}`;
      setItem('guestId', `_guest_${Date.now()}`); // save new guest on storage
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
        state.myUser = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // register
      .addCase(registerUser.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.myUser = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { logout, generateNewGuestId } = authSlice.actions;
export default authSlice.reducer;
