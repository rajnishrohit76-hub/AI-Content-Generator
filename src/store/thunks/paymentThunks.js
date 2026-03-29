import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const createOrderThunk = createAsyncThunk(
  'payment/createOrder',
  async (plan, { rejectWithValue }) => {
    try {
      const response = await api.post('/payment/create-order', { plan });
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create order');
    }
  }
);

export const verifyPaymentThunk = createAsyncThunk(
  'payment/verify',
  async (paymentData, { rejectWithValue }) => {
    try {
      const response = await api.post('/payment/verify-payment', paymentData);
      return response.data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Payment verification failed');
    }
  }
);
