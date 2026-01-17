import { combineReducers } from '@reduxjs/toolkit';
import auth from '../features/auth/index.js';
import products from '../features/products/index.js';

const rootReducer = combineReducers({
  auth: auth.reducer,
  products: products.reducer
});

export default rootReducer;
