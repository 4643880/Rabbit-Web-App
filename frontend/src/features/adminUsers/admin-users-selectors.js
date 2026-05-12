import { createSelector } from '@reduxjs/toolkit';

// Base Slice Selector
export const selectAdminUsersState = state => state.adminUsers;

// Select Users List
export const selectAdminUsersList = createSelector(
  [selectAdminUsersState],
  adminUsersState => adminUsersState.users
);

// Select user by id
export const selectUserById = createSelector(
  [selectAdminUsersList, (_, userId) => userId],
  (usersList, userId) => usersList.find(eachUser => eachUser._id === userId)
);

// Select users by id
export const selectUsersByRole = createSelector(
  [selectAdminUsersList, (_, role) => role],
  (usersList, role) => usersList.filter(eachUser => eachUser.role === role)
);

// Select Users Count
export const selectAdminUsersCount = createSelector(
  [selectAdminUsersList],
  usersList => usersList.length
);

// Select Loading
export const selectAdminUsersLoading = createSelector(
  [selectAdminUsersState],
  adminUsersState => adminUsersState.loading
);

// Select Error
export const selectAdminUsersError = createSelector(
  [selectAdminUsersState],
  adminUsersState => adminUsersState.error
);
