import { createSlice } from '@reduxjs/toolkit';
import { products } from '../data/products';

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: products },
  reducers: {
    setProducts(state, action) {
      state.items = action.payload;
    },
  },
});

export const { setProducts } = productsSlice.actions;
export default productsSlice.reducer;