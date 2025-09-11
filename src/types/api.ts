export interface UserProps {
  id: number;
  email: string;
  password_hash: string;
  phone: string;
  full_name: string;
  date_of_birth: string;
  gender: string | null;
  avatar_url: string | null;
  status: "active" | "inactive";
  role: string;
  email_verified: boolean;
  phone_verified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserResponse<T> {
  status: "success" | "error";
  message: string;
  data: T;
}

export interface ProductProps {
  id: number;
  name: string;
  slug: string;
  sku: string;
  category_id: string;
  brand_id: string;
  short_description: string;
  full_description: string;
  price: string;
  sale_price: string;
  cost_price: string;
  weight: string;
  dimensions: string;
  warranty_period: number;
  is_featured: boolean;
  status: "active" | "inactive";
  rating_average: string;
  rating_count: number;
  meta_title: string;
  meta_description: string;
  group_name: string;
  createdAt: string;
  updatedAt: string;
  category_name: string;
  brand_name: string;
  product_image: string[] | null | undefined;
}

export interface ProductResponse<T> {
  status: "success" | "error";
  message: string;
  data: T[] | T;
}

export interface LoginResponse<T> {
  status: "success" | "error";
  message: string;
  data: T;
}

export interface RegisterResponse {
  status: "success" | "error";
  message: string;
}

export interface CategoryProps {
  id: number;
  name: string;
  slug: string;
  description: string;
  image_url: string;
  parent_id: number | null;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export interface BrandProps {
  id: number;
  name: string;
  slug: string;
  description: string;
  logo_url: string;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}

export interface CartItemProps {
  id?: number;
  product_id?: number;
  variant_id?: number;
  quantity?: number;
  user_id?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ProductVariantProps {
  id: number;
  product_id: number;
  name: string;
  sku: string;
  price: string;
  sale_price: string;
  cost_price: string;
  stock_quantity: number;
  image_url: string;
  status: "active" | "inactive";
  createdAt: string;
  updatedAt: string;
}
