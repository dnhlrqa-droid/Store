import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../Store";
import type { PaginatePage, ApiResponse, Product } from "../../types/Types";
import  { inirialState } from "../../types/Types";



let abortController: AbortController | null = null;

export const fetchProducts = createAsyncThunk<
    { products: Product[]; page: number },
    PaginatePage,
    { state: RootState; rejectValue: string }
>(
    "products/fetch",
    async ({ page }, { rejectWithValue }) => {
        try {
            // إلغاء الطلب السابق إذا كان موجوداً
            if (abortController) {
                abortController.abort();
            }
            
            abortController = new AbortController();
            const limit = 10;
            const skip = (page - 1) * limit;
            
            const response = await fetch(
                `https://dummyjson.com/products?limit=${limit}&skip=${skip}`,
                { signal: abortController.signal }
            );
            
            if (!response.ok) {
                return rejectWithValue("Failed to fetch products");
            }
            
            const data: ApiResponse = await response.json();
            return { products: data.products, page };
        } catch (error) {
            // تجاهل أخطاء الإلغاء
            if (error instanceof Error && error.name === "AbortError") {
                return rejectWithValue("Request cancelled");
            }
            return rejectWithValue("Failed to fetch products: " + error);
        }
    }
);

const projectSlice = createSlice({
        name: "products",
        initialState: inirialState,
        reducers: {
            resetProducts: (state) => {
                state.data = [];
                state.currentPage = 1;
                state.hasMore = true;
                state.status = "idle";
            },
        },
        extraReducers: (builder) => {
            builder.addCase(fetchProducts.pending, (state) => {
                state.status = "loading";
                state.error = null;
            });
            builder.addCase(fetchProducts.fulfilled, (state, action) => {
                const { products, page } = action.payload;
                
                state.status = "succeeded";
                
                // إذا كانت الصفحة الأولى، استبدل البيانات
                if (page === 1) {
                    state.data = products;
                } else {
                    // وإلا أضف البيانات الجديدة
                    state.data = [...state.data, ...products];
                }
                
                state.currentPage = page;
                state.lastFetched = Date.now();
                
                // تحقق إذا كانت هناك بيانات أكثر
                state.hasMore = products.length === 10;
            });
            builder.addCase(fetchProducts.rejected, (state, action) => {
                // لا تحدث الحالة عند الإلغاء
                if (action.payload === "Request cancelled") {
                    return;
                }
                
                state.status = "failed";
                if (action.payload) {
                    state.error = action.payload;
                } else {
                    state.error = action.error.message ?? "Unknown error";
                }
            });
        }
});

export const { resetProducts } = projectSlice.actions;
export default projectSlice.reducer;