import { createSlice } from '@reduxjs/toolkit';
import { getAllProducts } from './admin-product-thunk';

const initialState = {
  adminProductsList: [],
  loading: false,
  error: null
};

const adminProductSlice = createSlice({
  name: 'adminProduct',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // Fetch Admin Products List
      .addCase(getAllProducts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.adminProductsList = action.payload;
      })
      .addCase(getAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch products!';
      });
  }
});

export const actions = adminProductSlice.actions;
export default adminProductSlice.reducer;
