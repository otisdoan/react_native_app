import { ProductProps } from "../types/api";

// Mock data for demo
export const mockProducts: ProductProps[] = [
  {
    id: 1,
    name: "iPhone 15 Pro Max 256GB",
    slug: "iphone-15-pro-max-256gb",
    sku: "IP15PM256",
    category_id: "1",
    brand_id: "1",
    short_description: "iPhone 15 Pro Max với chip A17 Pro mạnh mẽ",
    full_description:
      "iPhone 15 Pro Max mang đến hiệu năng đỉnh cao với chip A17 Pro, camera chuyên nghiệp và thiết kế titanium cao cấp.",
    price: "29990000",
    sale_price: "28490000",
    cost_price: "32990000",
    weight: "221",
    dimensions: "159.9 x 76.7 x 8.25 mm",
    warranty_period: 12,
    is_featured: true,
    status: "active",
    rating_average: "4.8",
    rating_count: 523,
    meta_title: "iPhone 15 Pro Max",
    meta_description: "iPhone 15 Pro Max chính hãng",
    group_name: "smartphone",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
    category_name: "Điện thoại",
    brand_name: "Apple",
    product_image: [
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 2,
    name: "Samsung Galaxy S24 Ultra 512GB",
    slug: "samsung-galaxy-s24-ultra-512gb",
    sku: "SGS24U512",
    category_id: "1",
    brand_id: "2",
    short_description: "Galaxy S24 Ultra với S Pen tích hợp",
    full_description:
      "Samsung Galaxy S24 Ultra với camera 200MP, S Pen tích hợp và hiệu năng flagship.",
    price: "27990000",
    sale_price: "26490000",
    cost_price: "30990000",
    weight: "232",
    dimensions: "162.3 x 79.0 x 8.6 mm",
    warranty_period: 12,
    is_featured: true,
    status: "active",
    rating_average: "4.7",
    rating_count: 412,
    meta_title: "Samsung Galaxy S24 Ultra",
    meta_description: "Galaxy S24 Ultra chính hãng",
    group_name: "smartphone",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
    category_name: "Điện thoại",
    brand_name: "Samsung",
    product_image: [
      "https://images.unsplash.com/photo-1610792516307-7d1b7f99b17c?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 3,
    name: "MacBook Air M3 15 inch 512GB",
    slug: "macbook-air-m3-15-512gb",
    sku: "MBA15M3512",
    category_id: "3",
    brand_id: "1",
    short_description: "MacBook Air 15 inch với chip M3 mạnh mẽ",
    full_description:
      "MacBook Air 15 inch với chip M3 8-core, 512GB SSD, màn hình Liquid Retina 15.3 inch.",
    price: "35990000",
    sale_price: "34490000",
    cost_price: "38990000",
    weight: "1510",
    dimensions: "340.4 x 237.6 x 11.5 mm",
    warranty_period: 12,
    is_featured: true,
    status: "active",
    rating_average: "4.9",
    rating_count: 287,
    meta_title: "MacBook Air M3 15 inch",
    meta_description: "MacBook Air M3 chính hãng",
    group_name: "laptop",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
    category_name: "Laptop",
    brand_name: "Apple",
    product_image: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 4,
    name: "iPad Pro 12.9 inch M2 WiFi 256GB",
    slug: "ipad-pro-129-m2-wifi-256gb",
    sku: "IPADPRO129M2256",
    category_id: "2",
    brand_id: "1",
    short_description: "iPad Pro 12.9 inch với chip M2 mạnh mẽ",
    full_description:
      "iPad Pro 12.9 inch với chip M2, màn hình Liquid Retina XDR, hỗ trợ Apple Pencil thế hệ 2.",
    price: "27990000",
    sale_price: "26490000",
    cost_price: "30990000",
    weight: "682",
    dimensions: "280.6 x 214.9 x 6.4 mm",
    warranty_period: 12,
    is_featured: true,
    status: "active",
    rating_average: "4.8",
    rating_count: 198,
    meta_title: "iPad Pro 12.9 inch M2",
    meta_description: "iPad Pro M2 chính hãng",
    group_name: "tablet",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
    category_name: "Tablet",
    brand_name: "Apple",
    product_image: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
    ],
  },
  {
    id: 5,
    name: "AirPods Pro 2nd Generation",
    slug: "airpods-pro-2nd-generation",
    sku: "APPRO2ND",
    category_id: "4",
    brand_id: "1",
    short_description: "AirPods Pro thế hệ 2 với chip H2",
    full_description:
      "AirPods Pro thế hệ 2 với chip H2, chống ồn chủ động nâng cao, âm thanh không gian.",
    price: "6290000",
    sale_price: "5990000",
    cost_price: "6990000",
    weight: "56.4",
    dimensions: "30.9 x 21.8 x 24.0 mm",
    warranty_period: 12,
    is_featured: true,
    status: "active",
    rating_average: "4.7",
    rating_count: 756,
    meta_title: "AirPods Pro 2nd Generation",
    meta_description: "AirPods Pro chính hãng",
    group_name: "audio",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
    category_name: "Âm thanh",
    brand_name: "Apple",
    product_image: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=400&fit=crop",
    ],
  },
];

export const mockService = {
  getProducts: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "success",
          message: "Products fetched successfully",
          data: mockProducts,
        });
      }, 500); // Simulate network delay
    });
  },

  getProductBySlug: (slug: string) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const product = mockProducts.find((p) => p.slug === slug);
        if (product) {
          resolve({
            status: "success",
            message: "Product fetched successfully",
            data: product,
          });
        } else {
          reject({
            status: "error",
            message: "Product not found",
          });
        }
      }, 500);
    });
  },
};
