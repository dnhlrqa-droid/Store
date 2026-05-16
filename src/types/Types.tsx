

// Data order  //

import type { ReactNode } from "react";

export type DataItems = {
  id?: number,
  name?: string,
  price?: number,
  quantity?: number,
  thumbnail?: string,
};

export type DataOrder = {
  id: number,
  date: string,
  status: 'completed' | 'shipped' | 'pending' | 'cancelled',
  total: number,
  items: DataItems[]
};


export type StorageShop = {
   Storage: DataOrder[]
};

/// ==== Types Shopping ==== ///
 interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string; 
}

export interface Order {
  id: string;
  date: string;
  status: 'completed' | 'shipped' | 'pending' | 'cancelled';
  total: number;
  items: OrderItem[];
}

// ===== data User ===== //
export type LoginPayload = {
  username: string; 
  password: string;
};

export type FavoriteItimsUser = {
  id: number,
  userId?: number,
  itemId: number,
};

export type FavoriteState = {
  favorites: FavoriteItimsUser[]
}

// type ShoppingItimsUser = {
//   shopping: DataOrder[]
// };

export type DataUser = {
  id: number,
  username: string,
  email: string,
  firstName: string,
  lastName: string,
  gender: string,
  image: string,
  accessToken: string,
  refreshToken: string,
};

export type User ={
  data: DataUser[]
}

// types component tost //
export type ToastType = "success" | "error" | "info";

export type ToastProps = {
    message?: string;
    type?: ToastType;
    icon?: ReactNode;
};

type ToastColors = {
    error: string | null;
    success: string | null;
    info: string | null;
};

export const colorsToast: ToastColors = {
   error: "bg-red-700",
   success: "bg-green-800",
   info: "bg-blue-700",
};


//
export type Product = {
    id: number;
    title: string;
    price: number;
    rating: number;
    reviews: [];
    stock: number;
    category?: string;
    description?: string;
    thumbnail?: string ;
};
 interface ProductState {
    data: Product[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
    lastFetched: number | null;
    currentPage: number;
    hasMore: boolean;
}

export const inirialState: ProductState = {
    data: [],
    status: "idle",
    error: null,
    lastFetched: null,
    currentPage: 0,
    hasMore: true,
};

export type ApiResponse = {
  products: Product[];
};

export type PaginatePage = {
    page: number;
    isInitial?: boolean;
}
