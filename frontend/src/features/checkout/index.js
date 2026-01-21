import checkoutReducer from './checkout-slice';
import * as checkoutThunk from './checkout-thunk';
import * as checkoutSelectors from './checkout-selectors';
import checkoutRepository from './checkout-repository';
import checkoutService from './checkout-service';

export default {
  checkoutRepository: checkoutRepository,
  cartService: checkoutService,
  reducer: checkoutReducer,
  thunks: checkoutThunk,
  selectors: checkoutSelectors
};
