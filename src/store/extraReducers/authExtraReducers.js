import { registerThunk, loginThunk, getMeThunk } from '../thunks/authThunks';

export const authExtraReducers = (builder) => {
  // Register
  builder
    .addCase(registerThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(registerThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.token = action.payload.token;
    })
    .addCase(registerThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

  // Login
  builder
    .addCase(loginThunk.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    .addCase(loginThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
      state.token = action.payload.token;
    })
    .addCase(loginThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });

  // Get Me
  builder
    .addCase(getMeThunk.pending, (state) => {
      state.loading = true;
    })
    .addCase(getMeThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    })
    .addCase(getMeThunk.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
};
