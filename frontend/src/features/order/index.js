import orderReducer from './order-slice';
import * as orderThunks from './order-thunk';
import * as orderSelectors from './order-selectors';
import orderRepository from './order-repository';
import orderService from './order-service';

export default {
  orderRepository: orderRepository,
  orderService: orderService,
  reducer: orderReducer,
  thunks: orderThunks,
  selectors: orderSelectors
};
