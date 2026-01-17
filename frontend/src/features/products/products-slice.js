import { createSlice } from '@reduxjs/toolkit';
import { fetchProducts, fetchSingleProductById } from './products-thunk';
import { DEFAULT_FILTERS } from '../../constants/filters';

const initialState = {
  products: [],
  selectedProduct: null,
  similarProducts: [],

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
      });
  }
});

export const productActions = productSlice.actions;
export default productSlice.reducer;
