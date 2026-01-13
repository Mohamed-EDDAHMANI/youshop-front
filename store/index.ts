import { configureStore } from "@reduxjs/toolkit";
import authReducer, { logout, refreshToken } from "./slices/authSlice";
import productSlice from "./slices/productSlice";
import categorySlice from "./slices/categorySlice";
import { setupInterceptors } from "@/services/api";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productSlice,
    categories: categorySlice,
  },
});

setupInterceptors(store, { logout, refreshToken });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
