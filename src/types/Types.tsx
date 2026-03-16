

// Data order  //

export type DataItems = {
  id?: number,
  name?: string,
  price?: number,
  quantity?: number,
  image?: string,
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


export type DataUser = {
  id: number,
  username: string,
  email: string,
  firstName: string,
  lastName: string,
  gender: string,
  image: string,
  accessToken: string,
  refreshToken: string
};

export type User ={
  data: DataUser[]
}

