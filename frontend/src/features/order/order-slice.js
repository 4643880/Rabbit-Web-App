import { createSlice } from '@reduxjs/toolkit';
import { fetchOrders, findOrderById } from './order-thunk';

const initialState = {
  ordersList: [],
  totalOrders: 0,
  orderDetails: null,

  loading: false,
  error: null
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // Fetch User Orders
      .addCase(fetchOrders.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.ordersList = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch orders!';
      })
      // Fetch order details
      .addCase(findOrderById.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(findOrderById.fulfilled, (state, action) => {
        state.loading = false;
        state.orderDetails = action.payload;
      })
      .addCase(findOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch order details by ID!';
      });
  }
});

export const actions = orderSlice.actions;
export default orderSlice.reducer;
