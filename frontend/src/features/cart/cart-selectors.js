import { createSelector } from '@reduxjs/toolkit';

// Base selector to get the cart slice
export const selectCartState = state => state.cart;

// Selector to get the entire cart object
export const selectCart = createSelector(
  selectCartState,
  cartState => cartState.cart || { items: [] }
);

// Selector to get cart products array
export const selectCartProductsList = createSelector(
  selectCartState,
  cart => cart?.cart?.data?.items || []
);

// Selector to get Total number of items in the cart
export const selectTotalNumberOfItemsInCart = createSelector(
  selectCartProductsList,
  productsList =>
    productsList.reduce((total, item) => total + (item.quantity || 0), 0)
);

// Selector to get Total Price of Cart Items
export const selectTotalCartPrice = createSelector(
  selectCartProductsList,
  products =>
    products.reduce(
      (total, item) => total + (item.quantity || 0) * (item.price || 0),
      0
    )
);

// Selector to get loading state
export const selectCartLoading = createSelector(
  selectCartState,
  cartState => cartState.loading
);

// Selector to get error state
export const selectCartError = createSelector(
  selectCartState,
  cartState => cartState.error
);

// Selector to check if cart is empty
export const selectIsCartEmpty = createSelector(
  selectCartProductsList,
  products => products.length === 0
);
