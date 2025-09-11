import React from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Input,
  Pressable,
  Badge,
} from "native-base";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { useAppSelector } from "../../store/hooks";

const HeaderHome = () => {
  const router = useRouter();
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);
  const { totalCart } = useAppSelector((state) => state.cart);

  const handleCartPress = () => {
    if (isLoggedIn) {
      router.push("/(tabs)/cart");
    } else {
      router.push("/login");
    }
  };

  const handleProfilePress = () => {
    if (isLoggedIn) {
      router.push("/(tabs)/profile");
    } else {
      router.push("/login");
    }
  };

  return (
    <VStack bg="red.600" pt={2} pb={4}>
      {/* Top promotion bar */}
      <Box bg="red.700" py={2}>
        <Text color="white" fontSize="xs" textAlign="center" numberOfLines={1}>
          🚚 Giao nhanh - Miễn phí cho đơn 300k • 🔄 Thu cũ giá ngon
        </Text>
      </Box>

      {/* Main header */}
      <HStack px={4} py={3} alignItems="center" space={3}>
        {/* Location */}
        <Pressable>
          <HStack alignItems="center" space={1}>
            <Ionicons name="location-outline" size={16} color="white" />
            <VStack>
              <Text color="white" fontSize="xs">
                Giao đến
              </Text>
              <Text color="white" fontSize="xs" fontWeight="bold">
                Bình Định
              </Text>
            </VStack>
          </HStack>
        </Pressable>

        {/* Search bar */}
        <Input
          flex={1}
          placeholder="Bạn muốn mua gì hôm nay?"
          bg="white"
          borderRadius="full"
          py={2}
          px={4}
          fontSize="sm"
          InputLeftElement={
            <Box ml={4}>
              <Ionicons name="search" size={20} color="#666" />
            </Box>
          }
        />

        {/* Cart and Profile */}
        <HStack space={3}>
          <Pressable onPress={handleCartPress}>
            <Box position="relative">
              <Ionicons name="cart-outline" size={24} color="white" />
              {totalCart > 0 && (
                <Badge
                  position="absolute"
                  top={-8}
                  right={-8}
                  bg="yellow.400"
                  rounded="full"
                  minW={5}
                  h={5}
                  _text={{
                    color: "red.600",
                    fontSize: "xs",
                    fontWeight: "bold",
                  }}
                >
                  {totalCart}
                </Badge>
              )}
            </Box>
          </Pressable>

          <Pressable onPress={handleProfilePress}>
            {isLoggedIn ? (
              <HStack alignItems="center" space={1}>
                <Ionicons
                  name="person-circle-outline"
                  size={24}
                  color="white"
                />
                <VStack>
                  <Text color="white" fontSize="xs" numberOfLines={1} maxW={16}>
                    {user?.full_name || "User"}
                  </Text>
                </VStack>
              </HStack>
            ) : (
              <HStack alignItems="center" space={1}>
                <Ionicons name="person-outline" size={20} color="white" />
                <Text color="white" fontSize="xs">
                  Đăng nhập
                </Text>
              </HStack>
            )}
          </Pressable>
        </HStack>
      </HStack>

      {/* Quick actions */}
      <HStack px={4} justifyContent="space-around">
        <Pressable>
          <VStack alignItems="center" space={1}>
            <Ionicons name="storefront-outline" size={20} color="white" />
            <Text color="white" fontSize="xs">
              Cửa hàng
            </Text>
          </VStack>
        </Pressable>

        <Pressable>
          <VStack alignItems="center" space={1}>
            <Ionicons name="receipt-outline" size={20} color="white" />
            <Text color="white" fontSize="xs">
              Đơn hàng
            </Text>
          </VStack>
        </Pressable>

        <Pressable>
          <VStack alignItems="center" space={1}>
            <Ionicons name="call-outline" size={20} color="white" />
            <Text color="white" fontSize="xs">
              1800 2097
            </Text>
          </VStack>
        </Pressable>

        <Pressable>
          <VStack alignItems="center" space={1}>
            <Ionicons name="download-outline" size={20} color="white" />
            <Text color="white" fontSize="xs">
              Tải app
            </Text>
          </VStack>
        </Pressable>
      </HStack>
    </VStack>
  );
};

export default HeaderHome;
