import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DataOrder, DataItems } from "../../types/Types";


const initialState: DataOrder = {
    id: Date.now(),
    date: new Date().toISOString(),
    status: "shipped",
    total: 0,
    items: []
};

const orderReducer = createSlice({
    name: "order",
    initialState,
    reducers: {
       addOrder: (state, action: PayloadAction<DataItems>) => {
            const unOrder = state.items.find((item) => item.id === action.payload.id);
               if(unOrder){
                  console.log("the projuct is a existing");
               }else {
                   state.items.push(action.payload);
               }
    
             state.total = state.items.reduce((sam, item) => sam + Number(item.price) * Number(item.quantity),0)
        },
        addSelectPruojuct: (state, action) => {
            
            state.items = action.payload
            state.total = state.items.reduce((sam, item) => sam + Number(item.price) * Number(item.quantity),0);
        },
        removeOrders: (state) => {
          state.items = []
        },
    }
});
export const {addOrder, addSelectPruojuct, removeOrders} = orderReducer.actions;
export default orderReducer.reducer