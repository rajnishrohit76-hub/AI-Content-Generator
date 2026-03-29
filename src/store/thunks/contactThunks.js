import { createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

// POST /api/contact
export const submitContactThunk = createAsyncThunk(
    'contact/submit',
    async (formData, { rejectWithValue }) => {
        try {
            const response = await api.post('/contact', formData);
            return response.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 'Failed to send message. Please try again.'
            );
        }
    }
);
