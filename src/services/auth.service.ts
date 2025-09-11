import { API_URL } from "../constants/apiUrl";
import { LoginResponse, RegisterResponse, UserProps } from "../types/api";
import { LoginFormType, RegisterFormType } from "../types/forms";
import axiosInstance from "../utils/axios";

export const authService = {
  login: async (payload: LoginFormType) => {
    const response = await axiosInstance.post<LoginResponse<UserProps>>(
      API_URL.LOGIN,
      payload
    );
    return response.data;
  },

  register: async (payload: RegisterFormType) => {
    const response = await axiosInstance.post<RegisterResponse>(
      API_URL.REGISTER,
      payload
    );
    return response.data;
  },

  loginByGoogle: async (token: string | undefined) => {
    const response = await axiosInstance.post<LoginResponse<UserProps>>(
      API_URL.GOOGLE,
      { token }
    );
    return response.data;
  },
};
