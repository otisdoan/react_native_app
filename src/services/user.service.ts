import { API_URL } from "../constants/apiUrl";
import { UserProps, UserResponse } from "../types/api";
import axiosInstance from "../utils/axios";

export const userService = {
  getById: async () => {
    const response = await axiosInstance.get<UserResponse<UserProps>>(
      `${API_URL.USER}/profile`
    );
    return response.data;
  },

  updateProfile: async (payload: Partial<UserProps>) => {
    const response = await axiosInstance.put<UserResponse<UserProps>>(
      `${API_URL.USER}/profile`,
      payload
    );
    return response.data;
  },
};
