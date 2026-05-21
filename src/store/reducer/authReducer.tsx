import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getStorageUser, saveStorageUser } from "../../data/Storafe";
import type { DataUser, LoginPayload } from "../../types/Types";

const initialState = {
  user: null as DataUser | null,
  token: getStorageUser("token") || null,
  loading: "idle",
  error: "",
};



export const authUser = createAsyncThunk<DataUser, void,{ rejectValue: string }>("auth/User",
 async (_, { rejectWithValue }) => {
  try{
      const response = await fetch("https://dummyjson.com/auth/me",{
      method: "GET",
      headers:{
          "Authorization": `Bearer ${getStorageUser("token")}`,
      }
      });
      const data = await response.json();
    
    if (!response.ok) {
      return rejectWithValue(data.message || "auth failed"); 
    }
    return data; 
  } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "auth failed"
      );
    }
 }

);
export const loginUser = createAsyncThunk<DataUser, LoginPayload, { rejectValue: string }>("auth/loginUser",
 async (userData, { rejectWithValue }) => {
  try{
      const response = await fetch("https://dummyjson.com/auth/login",{
      method: "POST",
      headers:{
          "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
      });
      const data = await response.json();
    
    if (!response.ok) {
      return rejectWithValue(data.message || "Login failed"); 
    }
    return data; 
  } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Login failed"
      );
    }
 }

);


const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
  extraReducers: (builder) => {
    builder
    .addCase(loginUser.pending, (state) => {
        state.loading = "loading";
      })
    .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = "succeeded";
        state.token = action.payload.accessToken;
        saveStorageUser("token", state.token);
      })
    .addCase(loginUser.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.error.message || "rejected";
      })
    .addCase(authUser.pending, (state) => {
        state.loading = "loading";
    })
    .addCase(authUser.fulfilled, (state, action) => {
        state.loading = "successed";
        state.user = action.payload;
    })
    .addCase(authUser.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.error.message || "rejected"
        state.token = null;
    })
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
