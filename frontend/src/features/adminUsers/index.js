import adminUsersReducer from './admin-users-slice';
import * as adminUsersThunks from './admin-users-thunk';
import * as adminUsersSelectors from './admin-users-selectors';
import adminUsersRepository from './admin-users-repository';
import adminUsersService from './admin-users-service';

export default {
  adminUsersRepository: adminUsersRepository,
  adminUsersService: adminUsersService,
  reducer: adminUsersReducer,
  thunks: adminUsersThunks,
  selectors: adminUsersSelectors
};
