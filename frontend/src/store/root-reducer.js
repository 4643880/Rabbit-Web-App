import { combineReducers } from '@reduxjs/toolkit';
import auth from '../features/auth/index.js';
import products from '../features/products/index.js';
import cart from '../features/cart/index.js';
import checkout from '../features/checkout/index.js';

const rootReducer = combineReducers({
  auth: auth.reducer,
  products: products.reducer,
  cart: cart.reducer,
  checkout: checkout.reducer
});

export default rootReducer;
