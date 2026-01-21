import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null
};

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {}
  // extraReducers: builder => {}
});

export const actions = checkoutSlice.actions;
export default checkoutSlice.reducer;
