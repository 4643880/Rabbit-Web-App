import authReducer from './auth-slice';
import * as authThunks from './auth-thunk';
import * as authSelectors from './auth-selectors';
import authRepository from './auth-repository';
import authService from './auth-service';

export default {
  authRepository: authRepository,
  authService: authService,
  reducer: authReducer,
  thunks: authThunks,
  selectors: authSelectors
};
