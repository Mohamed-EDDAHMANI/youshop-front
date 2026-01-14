import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
// @ts-ignore
import storage from 'redux-persist/lib/storage'; // defaults to localStorage for web
import authReducer, { logout, refreshToken } from "./slices/authSlice";
import productSlice from "./slices/productSlice";
import categorySlice from "./slices/categorySlice";
import cartReducer from "./slices/cartSlice";
import { setupInterceptors } from "@/services/api";

const rootReducer = combineReducers({
  auth: authReducer,
  products: productSlice,
  categories: categorySlice,
  cart: cartReducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth', 'cart'], // only cache auth and cart state
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

setupInterceptors(store, { logout, refreshToken });

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
