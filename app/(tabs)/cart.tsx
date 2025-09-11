import React, { useEffect } from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Image,
  Pressable,
  Divider,
  ScrollView,
  Center,
} from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { useAppDispatch, useAppSelector } from "../../src/store/hooks";
import {
  fetchCart,
  updateCartItem,
  removeCartItem,
} from "../../src/store/slices/cartSlice";

export default function CartScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { items, totalCart, isLoading } = useAppSelector((state) => state.cart);
  const { isLoggedIn } = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (isLoggedIn) {
      dispatch(fetchCart());
    }
  }, [dispatch, isLoggedIn]);

  const formatPrice = (price: string | number) => {
    return Number(price).toLocaleString("vi-VN") + "đ";
  };

  const calculateTotal = () => {
    return items.reduce((total, item) => {
      return total + Number(item.product_id) * (item.quantity || 1);
    }, 0);
  };

  const handleUpdateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      dispatch(removeCartItem(itemId));
    } else {
      dispatch(updateCartItem({ id: itemId, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (itemId: number) => {
    dispatch(removeCartItem(itemId));
  };

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <VStack
          flex={1}
          justifyContent="center"
          alignItems="center"
          px={4}
          space={6}
        >
          <VStack alignItems="center" space={4}>
            <Ionicons name="cart-outline" size={80} color="#ccc" />
            <Text fontSize="lg" fontWeight="bold" textAlign="center">
              Bạn chưa đăng nhập
            </Text>
            <Text fontSize="md" color="gray.500" textAlign="center">
              Đăng nhập để xem giỏ hàng của bạn
            </Text>
          </VStack>

          <Button
            onPress={() => router.push("/login")}
            bg="red.600"
            size="lg"
            width="100%"
            _pressed={{ bg: "red.700" }}
          >
            Đăng nhập
          </Button>
        </VStack>
      </SafeAreaView>
    );
  }

  if (items.length === 0) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <VStack flex={1} bg="white">
          {/* Header */}
          <HStack
            px={4}
            py={3}
            alignItems="center"
            justifyContent="center"
            bg="red.600"
          >
            <Text fontSize="lg" fontWeight="bold" color="white">
              Giỏ hàng ({totalCart})
            </Text>
          </HStack>

          <VStack
            flex={1}
            justifyContent="center"
            alignItems="center"
            px={4}
            space={6}
          >
            <VStack alignItems="center" space={4}>
              <Image
                source={{
                  uri: "https://via.placeholder.com/150x150/f3f4f6/9ca3af?text=Empty+Cart",
                }}
                alt="Empty Cart"
                size={40}
              />
              <Text fontSize="lg" fontWeight="bold" textAlign="center">
                Giỏ hàng trống
              </Text>
              <Text fontSize="md" color="gray.500" textAlign="center">
                Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm
              </Text>
            </VStack>

            <Button
              onPress={() => router.push("/")}
              bg="red.600"
              size="lg"
              width="100%"
              _pressed={{ bg: "red.700" }}
            >
              Tiếp tục mua sắm
            </Button>
          </VStack>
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
          bg="red.600"
        >
          <Text fontSize="lg" fontWeight="bold" color="white">
            Giỏ hàng ({totalCart})
          </Text>
          <Pressable>
            <Text color="white" fontSize="sm">
              Sửa
            </Text>
          </Pressable>
        </HStack>

        <ScrollView flex={1} showsVerticalScrollIndicator={false}>
          <VStack space={0} divider={<Divider />}>
            {items.map((item, index) => (
              <Box key={item.id || index} px={4} py={4}>
                <HStack space={3} alignItems="flex-start">
                  <Image
                    source={{ uri: "https://via.placeholder.com/80x80" }}
                    alt="Product"
                    size={20}
                    rounded="md"
                  />

                  <VStack flex={1} space={2}>
                    <Text fontSize="sm" fontWeight="medium" numberOfLines={2}>
                      Sản phẩm #{item.product_id}
                    </Text>

                    <HStack justifyContent="space-between" alignItems="center">
                      <Text fontSize="md" fontWeight="bold" color="red.600">
                        {formatPrice(999000)}
                      </Text>

                      <HStack alignItems="center" space={2}>
                        <Pressable
                          onPress={() =>
                            handleUpdateQuantity(
                              item.id!,
                              (item.quantity || 1) - 1
                            )
                          }
                          bg="gray.100"
                          p={1}
                          rounded="md"
                        >
                          <Ionicons name="remove" size={16} color="#000" />
                        </Pressable>

                        <Text
                          fontSize="md"
                          fontWeight="bold"
                          minW={8}
                          textAlign="center"
                        >
                          {item.quantity || 1}
                        </Text>

                        <Pressable
                          onPress={() =>
                            handleUpdateQuantity(
                              item.id!,
                              (item.quantity || 1) + 1
                            )
                          }
                          bg="gray.100"
                          p={1}
                          rounded="md"
                        >
                          <Ionicons name="add" size={16} color="#000" />
                        </Pressable>
                      </HStack>
                    </HStack>

                    <HStack justifyContent="space-between" alignItems="center">
                      <Text fontSize="sm" color="gray.500">
                        Còn lại: 10 sản phẩm
                      </Text>

                      <Pressable onPress={() => handleRemoveItem(item.id!)}>
                        <HStack alignItems="center" space={1}>
                          <Ionicons
                            name="trash-outline"
                            size={16}
                            color="#dc2626"
                          />
                          <Text fontSize="sm" color="red.600">
                            Xóa
                          </Text>
                        </HStack>
                      </Pressable>
                    </HStack>
                  </VStack>
                </HStack>
              </Box>
            ))}
          </VStack>

          {/* Voucher Section */}
          <Box
            mx={4}
            my={4}
            p={4}
            bg="blue.50"
            rounded="lg"
            borderWidth={1}
            borderColor="blue.200"
          >
            <HStack alignItems="center" justifyContent="space-between">
              <HStack alignItems="center" space={3}>
                <Ionicons name="pricetag" size={20} color="#2563eb" />
                <Text color="blue.700" fontWeight="medium">
                  Mã giảm giá
                </Text>
              </HStack>
              <Pressable>
                <Text color="blue.600" fontSize="sm">
                  Chọn mã
                </Text>
              </Pressable>
            </HStack>
          </Box>
        </ScrollView>

        {/* Summary */}
        <VStack px={4} py={4} bg="gray.50" space={3}>
          <HStack justifyContent="space-between" alignItems="center">
            <Text fontSize="sm" color="gray.600">
              Tạm tính ({totalCart} sản phẩm):
            </Text>
            <Text fontSize="sm" fontWeight="medium">
              {formatPrice(calculateTotal())}
            </Text>
          </HStack>

          <HStack justifyContent="space-between" alignItems="center">
            <Text fontSize="sm" color="gray.600">
              Phí vận chuyển:
            </Text>
            <Text fontSize="sm" fontWeight="medium" color="green.600">
              Miễn phí
            </Text>
          </HStack>

          <Divider />

          <HStack justifyContent="space-between" alignItems="center">
            <Text fontSize="lg" fontWeight="bold">
              Tổng cộng:
            </Text>
            <Text fontSize="lg" fontWeight="bold" color="red.600">
              {formatPrice(calculateTotal())}
            </Text>
          </HStack>
        </VStack>

        {/* Checkout Button */}
        <Box px={4} py={4} bg="white" shadow={5}>
          <Button
            bg="red.600"
            size="lg"
            _pressed={{ bg: "red.700" }}
            onPress={() => {
              // Navigate to checkout
            }}
          >
            Mua hàng ({totalCart})
          </Button>
        </Box>
      </VStack>
    </SafeAreaView>
  );
}
