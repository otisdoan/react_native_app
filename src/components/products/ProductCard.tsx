import React from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Image,
  Pressable,
  Badge,
} from "native-base";
import { Ionicons } from "@expo/vector-icons";

import { ProductProps } from "../../types/api";

interface ProductCardProps {
  product: ProductProps;
  onPress: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onPress }) => {
  const formatPrice = (price: string) => {
    return Number(price).toLocaleString("vi-VN") + "đ";
  };

  return (
    <Pressable onPress={onPress} _pressed={{ opacity: 0.8 }}>
      <Box bg="white" rounded="lg" shadow={2} p={3}>
        <VStack space={3}>
          {/* Product Image */}
          <Box position="relative">
            <Image
              source={{
                uri:
                  product.product_image?.[0] ||
                  "https://via.placeholder.com/200x200",
              }}
              alt={product.name}
              width="100%"
              height={150}
              resizeMode="contain"
            />

            {/* Discount Badge */}
            <Badge
              position="absolute"
              top={-1}
              left={-1}
              bg="red.600"
              rounded="md"
              px={2}
              py={1}
            >
              <Text color="white" fontSize="xs" fontWeight="bold">
                Giảm 14%
              </Text>
            </Badge>

            {/* Favorite Button */}
            <Pressable position="absolute" top={1} right={1} p={1}>
              <Ionicons name="heart-outline" size={20} color="#dc2626" />
            </Pressable>
          </Box>

          {/* Product Info */}
          <VStack space={2}>
            <Text fontSize="sm" fontWeight="medium" numberOfLines={2} minH={10}>
              {product.name}
            </Text>

            {/* Price */}
            <HStack alignItems="baseline" space={2}>
              <Text fontSize="md" fontWeight="bold" color="red.600">
                {formatPrice(product.price)}
              </Text>
              <Text fontSize="xs" strikeThrough color="gray.500">
                {formatPrice(product.cost_price)}
              </Text>
            </HStack>

            {/* Promotions */}
            <VStack space={1}>
              <Box bg="blue.50" px={2} py={1} rounded="md">
                <Text fontSize="xs" color="blue.700">
                  🎁 Smember giảm đến 450.000đ
                </Text>
              </Box>
              <Box bg="purple.50" px={2} py={1} rounded="md">
                <Text fontSize="xs" color="purple.700">
                  🎓 S-Student giảm thêm 300.000đ
                </Text>
              </Box>
              <Box bg="gray.50" px={2} py={1} rounded="md">
                <Text fontSize="xs" color="gray.700" numberOfLines={2}>
                  💳 Không phí chuyển đổi khi trả góp 0%
                </Text>
              </Box>
            </VStack>

            {/* Rating and Favorite */}
            <HStack justifyContent="space-between" alignItems="center">
              <HStack alignItems="center" space={1}>
                <Ionicons name="star" size={14} color="#ffd700" />
                <Text fontSize="xs" color="gray.600">
                  {product.rating_average}
                </Text>
              </HStack>
              <HStack alignItems="center" space={1}>
                <Ionicons name="heart-outline" size={14} color="#3b82f6" />
                <Text fontSize="xs" color="blue.600">
                  Yêu thích
                </Text>
              </HStack>
            </HStack>
          </VStack>
        </VStack>
      </Box>
    </Pressable>
  );
};

export default ProductCard;
