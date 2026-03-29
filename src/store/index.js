import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import aiReducer from './slices/aiSlice';
import paymentReducer from './slices/paymentSlice';
import contactReducer from './slices/contactSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    ai: aiReducer,
    payment: paymentReducer,
    contact: contactReducer,
  },
});

