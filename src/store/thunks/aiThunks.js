import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const generateContentThunk = createAsyncThunk(
  'ai/generate',
  async (prompt, { rejectWithValue }) => {
    try {
      const response = await api.post('/ai/generate', { prompt });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Generation failed');
    }
  }
);

export const fetchHistoryThunk = createAsyncThunk(
  'ai/fetchHistory',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/ai/history');
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch history');
    }
  }
);
