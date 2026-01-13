import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/services/api";

const servicePrefix = "s2";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  isActive: boolean;
  createdAt: string;
  category?: {
    id: string;
    name: string;
    description: string;
  };
  inventory?: {
    id: string;
    sku: string;
    quantity: number;
    reserved: number;
  };
};

type ProductState = {
  products: Product[];
  loading: boolean;
};

const initialState: ProductState = {
  products: [],
  loading: false,
};

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => {
    const res = await api.get(`${servicePrefix}/products`);
    if (res.data && res.data.data && Array.isArray(res.data.data.products)) {
        return res.data.data.products;
    }
    return Array.isArray(res.data) ? res.data : [];
  }
);

export const createProduct = createAsyncThunk(
  "products/create",
  async (data: Product) => {
    const res = await api.post(`${servicePrefix}/products`, data);
    return res.data;
  }
);

export const updateProduct = createAsyncThunk(
  "products/update",
  async (data: Product) => {
    const res = await api.put(`${servicePrefix}/products/${data.id}`, data);
    return res.data;
  }
);

export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id: string) => {
    await api.delete(`${servicePrefix}/products/${id}`);
    return id;
  }
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products = action.payload;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.products.push(action.payload);
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const i = state.products.findIndex(p => p.id === action.payload.id);
        state.products[i] = action.payload;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter(p => p.id !== action.payload);
      });
  },
});

export default productSlice.reducer;
