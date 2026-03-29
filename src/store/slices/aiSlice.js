import { createSlice } from '@reduxjs/toolkit';
import { generateContentThunk, fetchHistoryThunk } from '../thunks/aiThunks';

const aiSlice = createSlice({
  name: 'ai',
  initialState: {
    history: [],
    loading: false,
    error: null,
    generatedContent: null,
  },
  reducers: {
    clearGeneratedContent: (state) => {
      state.generatedContent = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Generate Content
      .addCase(generateContentThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateContentThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // The backend returns { result, credits }
        const formattedContent = {
          ...action.payload,
          text: action.payload.result // Map for UI consistency
        };
        state.generatedContent = formattedContent;
        state.history = [formattedContent, ...state.history];
      })
      .addCase(generateContentThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Generation failed';
      })
      // Fetch History
      .addCase(fetchHistoryThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchHistoryThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.history = action.payload;
      })
      .addCase(fetchHistoryThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearGeneratedContent } = aiSlice.actions;
export default aiSlice.reducer;
