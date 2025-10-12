import authReducer from './auth-slice';
import * as authThunks from './auth-thunk';
import * as authSelectors from './auth-selectors';

export default {
  reducer: authReducer,
  thunks: authThunks,
  selectors: authSelectors
};
