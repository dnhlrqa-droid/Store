import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getStorageData, saveStorageData } from "../../data/Storafe";
import type { FavoriteItimsUser, FavoriteState } from "../../types/Types";



const initialState: FavoriteState = {
    favorites: getStorageData("favorites") || [],
}

const favoriteReducer = createSlice({
    name: "favorites",
    initialState,
    reducers:{ 
         addFavorite: (state, action: PayloadAction<FavoriteItimsUser>) => {
             state.favorites.push(action.payload);
             saveStorageData("favorites", state.favorites);
         },
        removeFavorite: (state, action: PayloadAction<number>) => {
            const deleteId = action.payload;
            const deletProjuctFavorite = state.favorites.filter((item) => item.itemId !== deleteId);
            state.favorites = deletProjuctFavorite;
            saveStorageData("favorites", deletProjuctFavorite);
        },
    }
 });

export const {addFavorite, removeFavorite} = favoriteReducer.actions;
export default favoriteReducer.reducer;