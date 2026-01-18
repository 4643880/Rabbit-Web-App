import cartReducer from './cart-slice';
import * as cartThunk from './cart-thunk.js';
import * as cartSelectors from './cart-selectors.js';
import cartRepository from './cart-repository';
import cartService from './cart-service';

export default {
  cartRepository: cartRepository,
  cartService: cartService,
  reducer: cartReducer,
  thunks: cartThunk,
  selectors: cartSelectors
};
