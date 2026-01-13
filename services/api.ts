import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/",
  withCredentials: true,
});

export const setupInterceptors = (store: any, { logout, refreshToken }: any) => {
  // attach access token
  api.interceptors.request.use((config) => {
    const token = store.getState().auth.accessToken;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // refresh token on 401
  api.interceptors.response.use(
    (res) => res,
    async (error) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        try {
          await store.dispatch(refreshToken()).unwrap();
          return api(originalRequest);
        } catch {
          store.dispatch(logout());
        }
      }

      return Promise.reject(error);
    }
  );
};

export default api;
