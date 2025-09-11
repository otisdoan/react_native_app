import React, { useEffect, useState } from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Image,
  ScrollView,
  Pressable,
  Badge,
  useToast,
} from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";

import { useAppDispatch, useAppSelector } from "../../src/store/hooks";
import { addToCart } from "../../src/store/slices/cartSlice";
import { productService } from "../../src/services/product.service";
import { ProductProps } from "../../src/types/api";

export default function ProductDetailScreen() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);

  const [product, setProduct] = useState<ProductProps | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (slug) {
      fetchProductDetail();
    }
  }, [slug]);

  const fetchProductDetail = async () => {
    try {
      const response = await productService.getProductBySlug(slug);
      if (response.data) {
        setProduct(
          Array.isArray(response.data) ? response.data[0] : response.data
        );
      }
    } catch (error) {
      console.error("Error fetching product:", error);
      toast.show({
        description: "Không thể tải thông tin sản phẩm",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      router.push("/login");
      return;
    }

    if (!product) return;

    try {
      await dispatch(
        addToCart({
          product_id: product.id,
          quantity,
          user_id: user?.id,
        })
      ).unwrap();

      toast.show({
        description: "Đã thêm sản phẩm vào giỏ hàng",
        status: "success",
      });
    } catch (error) {
      toast.show({
        description: "Không thể thêm sản phẩm vào giỏ hàng",
        status: "error",
      });
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/(tabs)/cart");
  };

  const formatPrice = (price: string) => {
    return Number(price).toLocaleString("vi-VN") + "đ";
  };

  if (loading) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <VStack flex={1} justifyContent="center" alignItems="center">
          <Text>Đang tải...</Text>
        </VStack>
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <VStack flex={1} justifyContent="center" alignItems="center">
          <Text>Không tìm thấy sản phẩm</Text>
        </VStack>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <VStack flex={1} bg="white">
        {/* Header */}
        <HStack
          px={4}
          py={3}
          alignItems="center"
          justifyContent="space-between"
          bg="white"
          shadow={1}
        >
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#000" />
          </Pressable>
          <Text
            fontSize="lg"
            fontWeight="bold"
            flex={1}
            textAlign="center"
            numberOfLines={1}
          >
            {product.name}
          </Text>
          <Pressable onPress={() => router.push("/(tabs)/cart")}>
            <Ionicons name="cart-outline" size={24} color="#000" />
          </Pressable>
        </HStack>

        <ScrollView flex={1} showsVerticalScrollIndicator={false}>
          {/* Product Images */}
          <VStack space={4} p={4}>
            <Box bg="gray.50" rounded="lg" p={4}>
              <Image
                source={{
                  uri:
                    product.product_image?.[selectedImage] ||
                    "https://via.placeholder.com/300x300",
                }}
                alt={product.name}
                width="100%"
                height={300}
                resizeMode="contain"
              />

              {/* Discount Badge */}
              <Box position="absolute" top={2} left={2}>
                <Badge bg="red.600" rounded="md">
                  <Text color="white" fontSize="xs" fontWeight="bold">
                    Giảm 14%
                  </Text>
                </Badge>
              </Box>

              {/* Favorite */}
              <Pressable position="absolute" top={2} right={2}>
                <Ionicons name="heart-outline" size={24} color="#dc2626" />
              </Pressable>
            </Box>

            {/* Image Thumbnails */}
            {product.product_image && product.product_image.length > 1 && (
              <HStack space={2}>
                {product.product_image.map((image, index) => (
                  <Pressable
                    key={index}
                    onPress={() => setSelectedImage(index)}
                    flex={1}
                  >
                    <Image
                      source={{ uri: image }}
                      alt={`${product.name} ${index + 1}`}
                      width="100%"
                      height={60}
                      rounded="md"
                      borderWidth={selectedImage === index ? 2 : 0}
                      borderColor="red.600"
                      resizeMode="contain"
                    />
                  </Pressable>
                ))}
              </HStack>
            )}
          </VStack>

          {/* Product Info */}
          <VStack space={4} px={4} pb={4}>
            <VStack space={2}>
              <Text fontSize="lg" fontWeight="bold">
                {product.name}
              </Text>

              <HStack alignItems="center" space={2}>
                <HStack alignItems="center" space={1}>
                  <Ionicons name="star" size={16} color="#ffd700" />
                  <Text fontSize="sm" color="gray.600">
                    {product.rating_average} ({product.rating_count} đánh giá)
                  </Text>
                </HStack>
                <Text color="gray.400">|</Text>
                <Text fontSize="sm" color="gray.600">
                  Đã bán {Math.floor(Math.random() * 1000)}
                </Text>
              </HStack>
            </VStack>

            {/* Price */}
            <VStack space={2}>
              <HStack alignItems="baseline" space={2}>
                <Text fontSize="xl" fontWeight="bold" color="red.600">
                  {formatPrice(product.price)}
                </Text>
                <Text fontSize="md" strikeThrough color="gray.500">
                  {formatPrice(product.cost_price)}
                </Text>
              </HStack>

              {/* Promotions */}
              <VStack space={2}>
                <Box bg="blue.50" p={3} rounded="md">
                  <Text fontSize="sm" color="blue.700">
                    🎁 Smember giảm đến 450.000đ
                  </Text>
                </Box>
                <Box bg="purple.50" p={3} rounded="md">
                  <Text fontSize="sm" color="purple.700">
                    🎓 S-Student giảm thêm 300.000đ
                  </Text>
                </Box>
                <Box bg="gray.50" p={3} rounded="md">
                  <Text fontSize="sm" color="gray.700">
                    💳 Không phí chuyển đổi khi trả góp 0% qua thẻ tín dụng kỳ
                    hạn 3-6 tháng
                  </Text>
                </Box>
              </VStack>
            </VStack>

            {/* Quantity */}
            <VStack space={2}>
              <Text fontWeight="bold">Số lượng:</Text>
              <HStack alignItems="center" space={3}>
                <Pressable
                  onPress={() => setQuantity(Math.max(1, quantity - 1))}
                  bg="gray.100"
                  p={2}
                  rounded="md"
                >
                  <Ionicons name="remove" size={20} color="#000" />
                </Pressable>
                <Text
                  fontSize="lg"
                  fontWeight="bold"
                  minW={10}
                  textAlign="center"
                >
                  {quantity}
                </Text>
                <Pressable
                  onPress={() => setQuantity(quantity + 1)}
                  bg="gray.100"
                  p={2}
                  rounded="md"
                >
                  <Ionicons name="add" size={20} color="#000" />
                </Pressable>
              </HStack>
            </VStack>

            {/* Product Description */}
            <VStack space={2}>
              <Text fontSize="md" fontWeight="bold">
                Mô tả sản phẩm
              </Text>
              <Text fontSize="sm" color="gray.600">
                {product.short_description || product.full_description}
              </Text>
            </VStack>

            {/* Specifications */}
            <VStack space={2}>
              <Text fontSize="md" fontWeight="bold">
                Thông số kỹ thuật
              </Text>
              <VStack space={2}>
                <HStack justifyContent="space-between">
                  <Text fontSize="sm" color="gray.600">
                    Thương hiệu:
                  </Text>
                  <Text fontSize="sm" fontWeight="medium">
                    {product.brand_name}
                  </Text>
                </HStack>
                <HStack justifyContent="space-between">
                  <Text fontSize="sm" color="gray.600">
                    Danh mục:
                  </Text>
                  <Text fontSize="sm" fontWeight="medium">
                    {product.category_name}
                  </Text>
                </HStack>
                <HStack justifyContent="space-between">
                  <Text fontSize="sm" color="gray.600">
                    Bảo hành:
                  </Text>
                  <Text fontSize="sm" fontWeight="medium">
                    {product.warranty_period} tháng
                  </Text>
                </HStack>
              </VStack>
            </VStack>
          </VStack>
        </ScrollView>

        {/* Bottom Actions */}
        <HStack p={4} space={3} bg="white" shadow={5}>
          <Button
            flex={1}
            variant="outline"
            borderColor="red.600"
            onPress={handleAddToCart}
            _text={{ color: "red.600" }}
            _pressed={{ bg: "red.50" }}
          >
            Thêm vào giỏ
          </Button>
          <Button
            flex={1}
            bg="red.600"
            onPress={handleBuyNow}
            _pressed={{ bg: "red.700" }}
          >
            Mua ngay
          </Button>
        </HStack>
      </VStack>
    </SafeAreaView>
  );
}
