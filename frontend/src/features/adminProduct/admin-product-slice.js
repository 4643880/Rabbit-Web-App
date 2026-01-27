import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  adminProductsList: [],
  loading: false,
  error: null
};

const adminProductSlice = createSlice({
  name: 'adminProduct',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder;
    // Fetch Users
    // .addCase(fetchUsers.pending, state => {
    //   state.loading = true;
    //   state.error = null;
    // })
    // .addCase(fetchUsers.fulfilled, (state, action) => {
    //   state.loading = false;
    //   state.users = action.payload;
    // })
    // .addCase(fetchUsers.rejected, (state, action) => {
    //   state.loading = false;
    //   state.error =
    //     action.payload ||
    //     action.error.message ||
    //     'Something went wrong, could not fetch users!';
    // })
  }
});

export const actions = adminProductSlice.actions;
export default adminProductSlice.reducer;
