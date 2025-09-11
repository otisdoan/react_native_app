import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { CartItemProps, ProductVariantProps } from "../../types/api";

interface CartState {
  items: CartItemProps[];
  totalCart: number;
  cartItem: ProductVariantProps[];
  isLoading: boolean;
  error: string | null;
}

const initialState: CartState = {
  items: [],
  totalCart: 0,
  cartItem: [],
  isLoading: false,
  error: null,
};

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      // Implement cart API call here
      // const response = await cartService.getAll();
      // return response.data;
      return [];
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch cart"
      );
    }
  }
);

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (item: CartItemProps, { rejectWithValue }) => {
    try {
      // Implement add to cart API call here
      // const response = await cartService.addItem(item);
      // return response.data;
      return item;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to add to cart"
      );
    }
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart: (state) => {
      state.items = [];
      state.totalCart = 0;
      state.cartItem = [];
    },
    updateCartItem: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((item) => item.id === id);
      if (item) {
        item.quantity = quantity;
      }
    },
    removeCartItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      state.totalCart = state.items.length;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
        state.totalCart = action.payload.length;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.totalCart = state.items.length;
      });
  },
});

export const { clearCart, updateCartItem, removeCartItem } = cartSlice.actions;
export default cartSlice.reducer;
