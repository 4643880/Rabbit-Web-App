export const selectAuth = state => state.auth;
export const selectUser = state => state.auth.myUser;
export const selectLoading = state => state.auth.loading;
export const selectGuestId = state => state.auth.guestId;
