import { createSlice } from '@reduxjs/toolkit';
import { submitContactThunk } from '../thunks/contactThunks';

const initialState = {
    loading: false,
    success: false,
    error: null,
    message: '',
};

const contactSlice = createSlice({
    name: 'contact',
    initialState,
    reducers: {
        resetContact: (state) => {
            state.loading = false;
            state.success = false;
            state.error = null;
            state.message = '';
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(submitContactThunk.pending, (state) => {
                state.loading = true;
                state.success = false;
                state.error = null;
                state.message = '';
            })
            .addCase(submitContactThunk.fulfilled, (state, action) => {
                state.loading = false;
                state.success = true;
                state.message = action.payload.message || 'Message sent successfully!';
            })
            .addCase(submitContactThunk.rejected, (state, action) => {
                state.loading = false;
                state.success = false;
                state.error = action.payload || 'Something went wrong.';
            });
    },
});

export const { resetContact } = contactSlice.actions;
export default contactSlice.reducer;
