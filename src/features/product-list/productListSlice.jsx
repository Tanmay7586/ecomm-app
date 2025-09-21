import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
// Make sure you have a corresponding API file to import from
import { fetchCount } from './productListApi'; 

const initialState = {
  value: 0,
  status: 'idle', // To track loading status
};

// 1. Create the async thunk for your API call
export const incrementAsync = createAsyncThunk(
  'product/fetchCount', // This becomes the action type prefix
  async (amount) => {
    const response = await fetchCount(amount);
    // The value we return becomes the `fulfilled` action payload
    return response.data;
  }
);

export const productListSlice = createSlice({
  name: 'product',
  initialState,
  // Reducers for synchronous actions go here
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
  },
  // 2. Add reducers for async actions here
  // This handles the lifecycle of the `incrementAsync` thunk
  extraReducers: (builder) => {
    builder
      .addCase(incrementAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(incrementAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.value += action.payload; // Add the amount from the API response
      })
      .addCase(incrementAsync.rejected, (state) => {
        state.status = 'failed';
      });
  },
});

// Export synchronous actions
export const { increment } = productListSlice.actions;

// Export selectors and the main reducer
export const selectCount = (state) => state.product.value;
export default productListSlice.reducer;