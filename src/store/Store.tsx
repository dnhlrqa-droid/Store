import { configureStore } from '@reduxjs/toolkit';
import projectSlice from "./reducer/Reducer"
import favoriteReducer from "./reducer/FavoritesSlice"
import  orderReducer  from './reducer/OrderReducer';
import ordersHistory from "./reducer/OrdersHistoryReducer"
import authSlice from "./reducer/UserReducer"

export const store = configureStore({
  reducer: {
    products: projectSlice,
    favorites: favoriteReducer,
    orders: orderReducer,
    ordersHistory: ordersHistory,
    authSlice: authSlice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;