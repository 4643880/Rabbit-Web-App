import { combineReducers } from '@reduxjs/toolkit';
import auth from '../features/auth/index.js';
import products from '../features/products/index.js';
import cart from '../features/cart/index.js';
import checkout from '../features/checkout/index.js';
import order from '../features/order/index.js';
import adminUsers from '../features/adminUsers/index.js';
import adminProduct from '../features/adminProduct/index.js';
import adminOrder from '../features/adminOrder/index.js';

const rootReducer = combineReducers({
  auth: auth.reducer,
  products: products.reducer,
  cart: cart.reducer,
  checkout: checkout.reducer,
  order: order.reducer,
  adminUsers: adminUsers.reducer,
  adminProduct: adminProduct.reducer,
  adminOrder: adminOrder.reducer
});

export default rootReducer;
