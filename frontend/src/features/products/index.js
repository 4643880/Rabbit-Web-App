import productReducer from './products-slice';
import * as productThunks from './products-thunk';
import * as productSelectors from './products-selectors';

export default {
  reducer: productReducer,
  thunks: productThunks,
  selectors: productSelectors
};
