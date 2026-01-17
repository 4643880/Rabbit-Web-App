import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {}
  // extraReducers: builder => {

  // }
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;
