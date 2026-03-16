import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../Store";

type Rating = {
    count: number;
    rate: number;
}

export type Product = {
    id: number;
    title: string;
    price: number;
    rating: Rating;
    category?: string;
    description?: string;
    image?: string ;
};

interface ProductState {
    data: Product[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
    lastFetched: number | null;
}

const inirialState: ProductState = {
    data: [],
    status: "idle",
    error: null,
    lastFetched: null,
};


export const fetchProducts = createAsyncThunk<Product[], void, {state: RootState; rejectValue: string}>(
    "products/fetch",
    async (_, {rejectWithValue }) => {
        try {
            const response = await fetch("https://fakestoreapi.com/products");
            if (!response.ok) {
              return rejectWithValue("Failed to fetch products");
            }
            const data: Product[] = await response.json();
            return data;
        }catch (error){
           return rejectWithValue("Failed to fetch products" + error );
        }
    }
);

const projectSlice = createSlice({
        name: "products",
        initialState: inirialState,
        reducers: {},
        extraReducers: (builder) => {
            builder.addCase(fetchProducts.pending, (state) => {
                state.status = "loading";
                state.error = null;
            });
            builder.addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.data = action.payload;
                state.lastFetched = Date.now();
            });
            builder.addCase(fetchProducts.rejected, (state, action) => {
                state.status = "failed";
                if (action.payload) {
                    state.error = action.payload;
                } else {
                    state.error = action.error.message ?? "Unknown error";
                }
            });
        }
});

export default projectSlice.reducer;