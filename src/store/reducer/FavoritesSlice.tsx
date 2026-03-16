import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getStorageData, saveStorageData } from "../../data/Storafe";


interface FavoriteState {
    favorites: number[]; 
}

const initialState: FavoriteState = {
    favorites: getStorageData("favorites") || [],
}

const favoriteReducer = createSlice({
    name: "favorites",
    initialState,
    reducers:{ 
         addFavorite: (state, action:  PayloadAction<number>) => {
             state.favorites.push(action.payload);
             const unique = [...new Set(state.favorites)];
             state.favorites = unique;
             saveStorageData("favorites", unique);
         },
        removeFavorite: (state, action: PayloadAction<number>) => {
            const deleteId = action.payload;
            const deletProjuctFavorite = state.favorites.filter((id) => id !== deleteId);
            state.favorites = deletProjuctFavorite;
            saveStorageData("favorites", deletProjuctFavorite);
        },
    }
 });

export const {addFavorite, removeFavorite} = favoriteReducer.actions;
export default favoriteReducer.reducer;