import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/services/api";

const servicePrefix = "s1";

type User = {
  id: string;
  email: string;
  name: string;
  role: string;
};

type AuthState = {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
};

const initialState: AuthState = {
  user: null,
  accessToken: null,
  loading: false,
};

export const login = createAsyncThunk(
  "auth/login",
  async (data: { email: string; password: string }) => {
    const res = await api.post(`${servicePrefix}/auth/login`, data);
    return res.data;
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (data: { email: string; password: string; fullName: string }) => {
    const res = await api.post(`${servicePrefix}/auth/register`, data);
    return res.data;
  }
);

export const refreshToken = createAsyncThunk(
  "auth/refresh",
  async () => {
    const res = await api.post(`${servicePrefix}/auth/refresh`);
    return res.data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.accessToken = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.accessToken = action.payload.accessToken;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.accessToken = action.payload.accessToken;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
