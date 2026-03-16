import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getStorageData, saveStorageData } from "../../data/Storafe";
import type { DataOrder } from "../../types/Types";


const initialState = {
    Shopping: getStorageData("shopping") || [],
};

const ordersHistory = createSlice({
    name: "ordersHistory",
    initialState,
    reducers: {
        addOrdersHistory: (state, action: PayloadAction<DataOrder>) => {
           const newOrderHistory =  [...state.Shopping, action.payload];
           state.Shopping = newOrderHistory;
           saveStorageData("shopping",newOrderHistory);
          
        },
        reamoveOrderHistory: (state, action: PayloadAction<number>) => {
            const newOrders = state.Shopping.filter((order: DataOrder) => order.id !== action.payload);
            state.Shopping = newOrders;
            saveStorageData("shopping",newOrders);
        },
    }
});

export const {addOrdersHistory, reamoveOrderHistory} = ordersHistory.actions
export default ordersHistory.reducer;