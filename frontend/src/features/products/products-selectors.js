// Select the entire products slice
export const selectProducts = state => state.products;

// Select the list of products
export const selectProductList = state => state.products.products;

// Select the new arrivals list
export const selectNewArrivalsList = state => state.products.newArrivalsList;

// Select the best Seller Product
export const selectBestSellerProduct = state =>
  state.products.bestSellerProduct;

// Select the currently selected product
export const selectSelectedProduct = state => state.products.selectedProduct;

// Select similar products
export const selectSimilarProducts = state => state.products.similarProducts;

// Select loading state
export const selectProductLoading = state => state.products.loading;

// Select error state
export const selectProductError = state => state.products.error;

// Select filters
export const selectProductFilters = state => state.products.filters;
