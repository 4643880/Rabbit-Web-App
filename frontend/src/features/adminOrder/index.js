import adminOrderReducer from './admin-order-slice';
import * as adminOrderThunks from './admin-order-thunk';
import * as adminOrderSelectors from './admin-order-selectors';
import adminOrderRepository from './admin-order-repository';
import adminOrderService from './admin-order-service';

export default {
  adminOrderRepository: adminOrderRepository,
  adminOrderService: adminOrderService,
  reducer: adminOrderReducer,
  thunks: adminOrderThunks,
  selectors: adminOrderSelectors
};
