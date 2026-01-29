import { createSlice } from '@reduxjs/toolkit';
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct
} from './admin-product-thunk';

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
      })
      // Create Product
      .addCase(createProduct.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.adminProductsList.push(action.payload);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not create product!';
      })
      // Update Product
      .addCase(updateProduct.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;

        const updatedProduct = action.payload;
        const productIdx = state.adminProductsList.findIndex(
          eachProduct => eachProduct._id === action.payload._id
        );

        if (productIdx !== -1) {
          state.adminProductsList[productIdx] = updatedProduct;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not update product!';
      })
      // Delete Product
      .addCase(deleteProduct.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.adminProductsList = state.adminProductsList.filter(
          eachProduct => eachProduct._id !== action.payload._id
        );
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not delete product!';
      });
  }
});

export const actions = adminProductSlice.actions;
export default adminProductSlice.reducer;
