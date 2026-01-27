import adminUsersReducer from './admin-product-slice';
import * as adminUsersThunks from './admin-product-thunk';
import * as adminUsersSelectors from './admin-product-selectors';
import adminUsersRepository from './admin-product-repository';
import adminUsersService from './admin-product-service';

export default {
  adminUsersRepository: adminUsersRepository,
  adminUsersService: adminUsersService,
  reducer: adminUsersReducer,
  thunks: adminUsersThunks,
  selectors: adminUsersSelectors
};
