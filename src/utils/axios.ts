import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import * as SecureStore from "expo-secure-store";

const axiosInstance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || "https://api.cellphones.com/api",
  withCredentials: false, // Set to false for mobile
  timeout: 10000, // 10 seconds timeout
});

axiosInstance.interceptors.request.use(
  async (config) => {
    const access_token = await SecureStore.getItemAsync("access_token");
    if (access_token) {
      config.headers.Authorization = `Bearer ${access_token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse): AxiosResponse => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        await axios.post(
          `${process.env.EXPO_PUBLIC_API_URL}/auth/refresh-token`,
          {}
        );
        return axiosInstance(originalRequest);
      } catch (err) {
        // Clear stored tokens on refresh failure
        await SecureStore.deleteItemAsync("access_token");
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
