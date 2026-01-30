import { createSlice } from '@reduxjs/toolkit';
import {
  deleteOrder,
  fetchAllOrders,
  updateOrderDeliveryStatus
} from './admin-order-thunk';

const initialState = {
  ordersList: [],
  totalOrders: 0,
  totalSales: 0,
  loading: false,
  error: null
};

const adminProductSlice = createSlice({
  name: 'adminOrder',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      // Fetch All Orders
      .addCase(fetchAllOrders.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.ordersList = action.payload;
        state.totalOrders = action.payload.length;
        state.totalSales = action.payload.reduce(
          (total, eachOrder) => total + eachOrder.totalPrice,
          0
        );
      })
      .addCase(fetchAllOrders.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not fetch all orders!';
      })
      // Update Order Delivery Status
      .addCase(updateOrderDeliveryStatus.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrderDeliveryStatus.fulfilled, (state, action) => {
        state.loading = false;
        const updatedOrder = action.payload;

        const updatedOrderIdx = state.ordersList.findIndex(
          eachOrder => eachOrder._id === updatedOrder._id
        );

        if (updatedOrderIdx !== -1) {
          state.ordersList[updatedOrderIdx] = updatedOrder;
        }
      })
      .addCase(updateOrderDeliveryStatus.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not update order delivery status!';
      })
      // Delete Order Delivery Status
      .addCase(deleteOrder.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.loading = false;
        const deletedOrderId = action.payload.id;

        state.ordersList = state.ordersList.filter(
          eachOrder => eachOrder._id !== deletedOrderId
        );
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload ||
          action.error.message ||
          'Something went wrong, could not delete order!';
      });
  }
});

export const actions = adminProductSlice.actions;
export default adminProductSlice.reducer;
