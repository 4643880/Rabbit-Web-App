import { combineReducers } from '@reduxjs/toolkit';
import auth from '../features/auth/index.js';

const rootReducer = combineReducers({
  auth: auth.reducer
});

export default rootReducer;
