import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {}

  // extraReducers: builder => {}
});

export const actions = adminSlice.actions;
export default adminSlice.reducer;
