// order-selectors.js
import { createSelector } from '@reduxjs/toolkit';

// Base selector
export const selectOrderState = state => state.order;

// Orders list
export const selectOrderList = createSelector(
  selectOrderState,
  orderState => orderState.ordersList || []
);

// Total orders count
export const selectTotalOrders = createSelector(
  selectOrderList,
  orders => orders.length
);

// Order details (for single order view)
export const selectOrderDetails = createSelector(
  selectOrderState,
  orderState => orderState.orderDetails
);

// Loading state
export const selectOrderLoading = createSelector(
  selectOrderState,
  orderState => orderState.loading
);

// Error state
export const selectOrderError = createSelector(
  selectOrderState,
  orderState => orderState.error
);
