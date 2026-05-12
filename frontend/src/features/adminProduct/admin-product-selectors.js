import { createSelector } from '@reduxjs/toolkit';

// Base slice selector
export const selectAdminProductState = state => state.adminProduct;

export const selectUploadedImages = state => state.adminProduct.uploadedImages;

export const selectUploading = state => state.adminProduct.uploading;

// Select all products
export const selectAdminProductsList = createSelector(
  [selectAdminProductState],
  adminProductState => adminProductState.adminProductsList
);

// Select a single product by ID
export const selectProductById = createSelector(
  [selectAdminProductsList, (_, productId) => productId],
  (productsList, productId) =>
    productsList.find(product => product._id === productId)
);

// 🏷️ Select products by brand
export const selectProductsByBrand = createSelector(
  [selectAdminProductsList, (_, brand) => brand],
  (productsList, brand) =>
    productsList.filter(
      product => product.brand?.toLowerCase() === brand?.toLowerCase()
    )
);

// Select products by category
export const selectProductsByCategory = createSelector(
  [selectAdminProductsList, (_, category) => category],
  (productsList, category) =>
    productsList.filter(
      product => product.category?.toLowerCase() === category?.toLowerCase()
    )
);

// Select featured products
export const selectFeaturedProducts = createSelector(
  [selectAdminProductsList],
  productsList => productsList.filter(product => product.isFeatured)
);

// Select total count of products
export const selectAdminProductsCount = createSelector(
  [selectAdminProductsList],
  productsList => productsList.length || 0
);

// Select loading state
export const selectAdminProductLoading = createSelector(
  [selectAdminProductState],
  adminProductState => adminProductState.loading
);

// Select error state
export const selectAdminProductError = createSelector(
  [selectAdminProductState],
  adminProductState => adminProductState.error
);
