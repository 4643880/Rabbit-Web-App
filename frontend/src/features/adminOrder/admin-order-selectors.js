import { createSelector } from '@reduxjs/toolkit';

// Base slice selector
export const selectAdminOrderState = state => state.adminOrder;

// Select all Orders List
export const selectAdminOrdersList = createSelector(
  [selectAdminOrderState],
  adminOrderState => adminOrderState.ordersList
);

// Total Orders Length
export const selectOrdersLength = createSelector(
  [selectAdminOrderState],
  adminOrderState => adminOrderState.ordersList.length
);

// Total Sales
export const selectTotalSales = createSelector(
  [selectAdminOrdersList],
  ordersList =>
    ordersList.reduce((total, eachOrder) => (total += eachOrder.totalPrice), 0)
);
// Select loading state
export const selectAdminProductLoading = createSelector(
  [selectAdminOrderState],
  adminProductState => adminProductState.loading
);

// Select error state
export const selectAdminProductError = createSelector(
  [selectAdminOrderState],
  adminProductState => adminProductState.error
);
