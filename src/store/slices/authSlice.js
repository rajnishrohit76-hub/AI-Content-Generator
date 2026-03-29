import { createSlice } from '@reduxjs/toolkit';
import { generateContentThunk } from '../thunks/aiThunks';
import { authExtraReducers } from '../extraReducers/authExtraReducers';

const initialState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
    },
    clearError: (state) => {
      state.error = null;
    },
    updateCredits: (state, action) => {
      if (state.user) {
        state.user.credits = action.payload;
      }
    }
  },
  extraReducers: (builder) => {
    builder.addCase(generateContentThunk.fulfilled, (state, action) => {
      if (state.user && action.payload.credits !== undefined) {
        state.user.credits = action.payload.credits;
      }
    });
    authExtraReducers(builder);
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
