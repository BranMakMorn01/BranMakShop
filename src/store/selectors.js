import { createSelector } from 'reselect';

const selectCart = (state) => state.cart;
const selectProducts = (state) => state.products;

export const selectCartItems = createSelector(
  [selectCart],
  (cart) => cart.items
);

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) => items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartTotal = createSelector(
  [selectCartItems],
  (items) => items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export const selectAllProducts = createSelector(
  [selectProducts],
  (products) => products.items
);
