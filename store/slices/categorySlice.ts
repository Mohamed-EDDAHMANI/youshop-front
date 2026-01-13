import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/services/api";

const servicePrefix = "s2";

export type Category = {
  id: string;
  name: string;
  description: string;
};

type CategoryState = {
  categories: Category[];
  loading: boolean;
  error: string | null;
};

const initialState: CategoryState = {
  categories: [],
  loading: false,
  error: null,
};

export const fetchCategories = createAsyncThunk(
  "categories/fetch",
  async () => {
    const res = await api.get(`${servicePrefix}/categories`);
    if (res.data && res.data.data && Array.isArray(res.data.data)) {
        return res.data.data;
    }

    if (Array.isArray(res.data)) {
        return res.data;
    }
    return [];
  }
);

const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
        .addCase(fetchCategories.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch categories";
      });
  },
});

export default categorySlice.reducer;
