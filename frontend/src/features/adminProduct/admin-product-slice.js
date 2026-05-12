import { createSlice } from '@reduxjs/toolkit';
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateAdminProduct,
  uploadProductImage
} from './admin-product-thunk';

const initialState = {
  adminProductsList: [],
  loading: false,
  error: null,
  uploading: false,
  uploadedImages: []
};

const adminProductSlice = createSlice({
  name: 'adminProduct',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // Upload Image
      .addCase(uploadProductImage.pending, state => {
        state.uploading = true;
      })

      .addCase(uploadProductImage.fulfilled, (state, action) => {
        state.uploading = false;

        // single image or array depending on API
        state.uploadedImages.push(action.payload);
      })

      .addCase(uploadProductImage.rejected, (state, action) => {
        state.uploading = false;
        state.error = action.payload;
      })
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
      .addCase(updateAdminProduct.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAdminProduct.fulfilled, (state, action) => {
        state.loading = false;

        const updatedProduct = action.payload;
        const productIdx = state.adminProductsList.findIndex(
          eachProduct => eachProduct._id === action.payload._id
        );

        if (productIdx !== -1) {
          state.adminProductsList[productIdx] = updatedProduct;
        }
      })
      .addCase(updateAdminProduct.rejected, (state, action) => {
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
