import productReducer from './products-slice';
import * as productThunks from './products-thunk';
import * as productSelectors from './products-selectors';
import productRepository from './product-repository';
import productService from './product-service';

export default {
  productRepository: productRepository,
  productService: productService,
  reducer: productReducer,
  thunks: productThunks,
  selectors: productSelectors
};
