import React, { useEffect, useState } from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  ScrollView,
  Image,
  Pressable,
  Badge,
  Center,
  Spinner,
} from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import HeaderHome from "../../src/components/common/HeaderHome";
import CategoryList from "../../src/components/common/CategoryList";
import ProductCard from "../../src/components/products/ProductCard";
import { productService } from "../../src/services/product.service";
import { ProductProps } from "../../src/types/api";

export default function HomeScreen() {
  const router = useRouter();
  const [products, setProducts] = useState<ProductProps[]>([]);
  const [loading, setLoading] = useState(true);

  const categories = [
    {
      id: 1,
      name: "Điện thoại",
      image: require("../../assets/images/icon.png"),
      color: "#ffe4e6",
    },
    {
      id: 2,
      name: "Tablet",
      image: require("../../assets/images/icon.png"),
      color: "#ffedd5",
    },
    {
      id: 3,
      name: "Laptop",
      image: require("../../assets/images/icon.png"),
      color: "#fee2e1",
    },
    {
      id: 4,
      name: "Âm thanh",
      image: require("../../assets/images/icon.png"),
      color: "#d1fae5",
    },
    {
      id: 5,
      name: "Đồng hồ",
      image: require("../../assets/images/icon.png"),
      color: "#e0e7ff",
    },
    {
      id: 6,
      name: "Camera",
      image: require("../../assets/images/icon.png"),
      color: "#e0f2fe",
    },
  ];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productService.getAll();
      if (Array.isArray(response.data)) {
        setProducts(response.data.slice(0, 10)); // Limit to 10 products for demo
      }
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleProductPress = (product: ProductProps) => {
    router.push(`/product/${product.slug}`);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <VStack flex={1} bg="white">
        <HeaderHome />

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Banner */}
          <Box px={4} py={2}>
            <Image
              source={{
                uri: "https://via.placeholder.com/350x150/ff6b6b/fff?text=Special+Offer",
              }}
              alt="Banner"
              width="100%"
              height={150}
              rounded="lg"
            />
          </Box>
          {/* Categories */}
          <VStack px={4} py={2}>
            <Text fontSize="lg" fontWeight="bold" mb={3}>
              Danh mục sản phẩm
            </Text>
            <CategoryList categories={categories} />
          </VStack>
          {/* Special Offers */}
          <VStack px={4} py={2}>
            <HStack justifyContent="space-between" alignItems="center" mb={3}>
              <Text fontSize="lg" fontWeight="bold">
                Flash Sale
              </Text>
              <Pressable>
                <HStack alignItems="center" space={1}>
                  <Text color="red.500" fontSize="sm">
                    Xem tất cả
                  </Text>
                  <Ionicons name="chevron-forward" size={16} color="#dc2626" />
                </HStack>
              </Pressable>
            </HStack>

            <HStack space={3} bg="gradient.red" p={3} rounded="lg">
              <VStack flex={1} justifyContent="center">
                <Text color="white" fontSize="md" fontWeight="bold">
                  Flash Sale đến 50%
                </Text>
                <Text color="white" fontSize="sm">
                  Chỉ hôm nay
                </Text>
              </VStack>
              <Image
                source={{
                  uri: "https://via.placeholder.com/80x80/fff/ff6b6b?text=Sale",
                }}
                alt="Sale"
                size={20}
              />
            </HStack>
          </VStack>
          {/* Products */}
          <VStack px={4} py={2}>
            <HStack justifyContent="space-between" alignItems="center" mb={3}>
              <Text fontSize="lg" fontWeight="bold">
                Sản phẩm nổi bật
              </Text>
              <Pressable>
                <HStack alignItems="center" space={1}>
                  <Text color="red.500" fontSize="sm">
                    Xem tất cả
                  </Text>
                  <Ionicons name="chevron-forward" size={16} color="#dc2626" />
                </HStack>
              </Pressable>
            </HStack>

            {loading ? (
              <Center py={10}>
                <Spinner color="red.500" size="lg" />
                <Text mt={2} color="gray.500">
                  Đang tải sản phẩm...
                </Text>
              </Center>
            ) : (
              <VStack space={3}>
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onPress={() => handleProductPress(product)}
                  />
                ))}
              </VStack>
            )}
          </VStack>
          {/* Special Promotion */}
          <VStack px={4} py={4}>
            <Box
              bg="blue.50"
              p={4}
              rounded="lg"
              borderWidth={1}
              borderColor="blue.200"
            >
              <HStack alignItems="center" space={3}>
                <Ionicons name="gift" size={24} color="#2563eb" />
                <VStack flex={1}>
                  <Text fontWeight="bold" color="blue.700">
                    Ưu đãi sinh viên
                  </Text>
                  <Text fontSize="sm" color="blue.600">
                    Giảm thêm 10% cho học sinh, sinh viên
                  </Text>
                </VStack>
                <Ionicons name="chevron-forward" size={20} color="#2563eb" />
              </HStack>
            </Box>
          </VStack>
          <Box height={100} /> {/* Bottom spacing */}
        </ScrollView>
      </VStack>
    </SafeAreaView>
  );
}
