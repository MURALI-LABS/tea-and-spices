import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import wishlistReducer from "./slices/wishlistSlice";
import uiReducer from "./slices/uiSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    ui: uiReducer,
  },
});

// Persist cart + wishlist so a refresh doesn't lose them
store.subscribe(() => {
  const state = store.getState();
  try {
    localStorage.setItem("leafy_cart", JSON.stringify(state.cart));
    localStorage.setItem("leafy_wishlist", JSON.stringify(state.wishlist));
  } catch {
    /* storage may be unavailable */
  }
});