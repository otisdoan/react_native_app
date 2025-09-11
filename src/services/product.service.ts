import { API_URL } from "../constants/apiUrl";
import { ProductProps, ProductResponse } from "../types/api";
import axiosInstance from "../utils/axios";
import { mockService } from "./mock.service";

// Use mock data for demo, switch to real API when backend is ready
const USE_MOCK_DATA = true;

export const productService = {
  getAll: async () => {
    if (USE_MOCK_DATA) {
      return (await mockService.getProducts()) as ProductResponse<ProductProps>;
    }

    const response = await axiosInstance.get<ProductResponse<ProductProps>>(
      API_URL.PRODUCT
    );
    return response.data;
  },

  getById: async (id: number) => {
    const response = await axiosInstance.get<ProductResponse<ProductProps>>(
      `${API_URL.PRODUCT}/${id}/detail`
    );
    return response.data;
  },

  getProductBySlug: async (slug: string) => {
    if (USE_MOCK_DATA) {
      return (await mockService.getProductBySlug(
        slug
      )) as ProductResponse<ProductProps>;
    }

    const response = await axiosInstance.get<ProductResponse<ProductProps>>(
      `${API_URL.OTHER_PRODUCT.GET_BY_SLUG}${slug}`
    );
    return response.data;
  },
};
