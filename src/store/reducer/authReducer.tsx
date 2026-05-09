import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getStorageToken, saveStorageToken } from "../../data/Storafe";
import type { DataUser, LoginPayload } from "../../types/Types";

const initialState = {
  user: getStorageToken("userData") || null,
  token: getStorageToken("token") || null,
  loading: "idle",
  error: "",
};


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
        state.user =  action.payload
        saveStorageToken("userData", state.user);
        state.token = action.payload.accessToken;
        saveStorageToken("token", state.token);
      })
    .addCase(loginUser.rejected, (state, action) => {
        state.loading = "failed";
        state.error = action.error.message || "";
      });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;