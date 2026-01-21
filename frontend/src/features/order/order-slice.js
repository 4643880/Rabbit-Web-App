import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  error: null
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder;
    // Create checkout
    // .addCase(createCheckout.pending, state => {
    //   state.loading = true;
    //   state.error = null;
    // })
    // .addCase(createCheckout.fulfilled, (state, action) => {
    //   state.loading = false;
    //   state.checkout = action.payload;
    // })
    // .addCase(createCheckout.error, (state, action) => {
    //   state.loading = false;
    //   state.error =
    //     action.payload ||
    //     action.error.message ||
    //     'Something went wrong, could not create checkout!';
    // });
  }
});

export const actions = orderSlice.actions;
export default orderSlice.reducer;
