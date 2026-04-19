import { createSlice } from '@reduxjs/toolkit';
import {
  fetchBestSeller,
  fetchNewArrivals,
  fetchProducts,
  fetchSimilarProducts,
  fetchSingleProductById,
  updateProduct
} from './products-thunk';
import { DEFAULT_FILTERS } from '../../constants/filters';

const initialState = {
  products: [],
  selectedProduct: null,
  similarProducts: [],
  newArrivalsList: [],
  bestSellerProduct: null,

  loading: false,
  error: null,
  filters: DEFAULT_FILTERS
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters: state => {
      state.filters = DEFAULT_FILTERS;
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    clearSelectedProduct: state => {
      state.selectedProduct = null;
    }
  },
  extraReducers: builder => {
    builder
      // Fetch Products based on filters
      .addCase(fetchProducts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.products = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch products!';
      })

      // Fetch Single Product
      .addCase(fetchSingleProductById.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSingleProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.selectedProduct = action.payload;
      })
      .addCase(fetchSingleProductById.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch product!';
      })

      // Fetch similar Products
      .addCase(fetchSimilarProducts.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSimilarProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.similarProducts = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(fetchSimilarProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch similar products!';
      })

      // Update Product
      .addCase(updateProduct.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        // --> Set updated product in already fetched list of product
        const updatedProduct = action.payload;
        const index = state.products.findIndex(
          eachProduct => eachProduct._id === updatedProduct._id
        );
        if (index !== -1) {
          state.products[index] = updatedProduct;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not update product!';
      })

      // Fetch new arrivals
      .addCase(fetchNewArrivals.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNewArrivals.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.newArrivalsList = Array.isArray(action.payload)
          ? action.payload
          : [];
      })
      .addCase(fetchNewArrivals.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch new arrivals!';
      })

      // Fetch Best Seller Product
      .addCase(fetchBestSeller.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBestSeller.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.bestSellerProduct = action.payload;
      })
      .addCase(fetchBestSeller.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch best seller!';
      });
  }
});

export const {
  setFilters,
  clearFilters,
  setSelectedProduct,
  clearSelectedProduct
} = productSlice.actions;
export default productSlice.reducer;
