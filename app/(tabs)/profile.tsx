import React from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Avatar,
  Pressable,
  Divider,
  useToast,
} from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

import { useAppDispatch, useAppSelector } from "../../src/store/hooks";
import { logoutUser } from "../../src/store/slices/authSlice";

export default function ProfileScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();
  const { user, isLoggedIn } = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      toast.show({
        description: "Đăng xuất thành công!",
        status: "success",
      });
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const menuItems = [
    {
      icon: "person-outline",
      title: "Thông tin cá nhân",
      onPress: () => {},
    },
    {
      icon: "receipt-outline",
      title: "Đơn hàng của tôi",
      onPress: () => {},
    },
    {
      icon: "heart-outline",
      title: "Sản phẩm yêu thích",
      onPress: () => {},
    },
    {
      icon: "location-outline",
      title: "Địa chỉ nhận hàng",
      onPress: () => {},
    },
    {
      icon: "card-outline",
      title: "Phương thức thanh toán",
      onPress: () => {},
    },
    {
      icon: "notifications-outline",
      title: "Thông báo",
      onPress: () => {},
    },
    {
      icon: "help-circle-outline",
      title: "Trợ giúp & Hỗ trợ",
      onPress: () => {},
    },
    {
      icon: "settings-outline",
      title: "Cài đặt",
      onPress: () => {},
    },
  ];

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
            <Avatar size="xl" bg="gray.300">
              <Ionicons name="person" size={40} color="#666" />
            </Avatar>
            <Text fontSize="lg" fontWeight="bold" textAlign="center">
              Bạn chưa đăng nhập
            </Text>
            <Text fontSize="md" color="gray.500" textAlign="center">
              Đăng nhập để xem thông tin tài khoản và quản lý đơn hàng
            </Text>
          </VStack>

          <VStack space={3} width="100%">
            <Button
              onPress={() => router.push("/login")}
              bg="red.600"
              size="lg"
              _pressed={{ bg: "red.700" }}
            >
              Đăng nhập
            </Button>
            <Button
              onPress={() => router.push("/register")}
              variant="outline"
              borderColor="red.600"
              size="lg"
              _text={{ color: "red.600" }}
              _pressed={{ bg: "red.50" }}
            >
              Đăng ký tài khoản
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
          justifyContent="center"
          bg="red.600"
        >
          <Text fontSize="lg" fontWeight="bold" color="white">
            Tài khoản
          </Text>
        </HStack>

        {/* User Info */}
        <VStack px={4} py={6} space={4}>
          <HStack alignItems="center" space={4}>
            <Avatar
              size="lg"
              bg="red.600"
              source={{ uri: user?.avatar_url || "" }}
            >
              {user?.full_name?.charAt(0) || "U"}
            </Avatar>
            <VStack flex={1} space={1}>
              <Text fontSize="lg" fontWeight="bold">
                {user?.full_name || "Người dùng"}
              </Text>
              <Text fontSize="sm" color="gray.500">
                {user?.phone}
              </Text>
              <Text fontSize="sm" color="gray.500">
                {user?.email}
              </Text>
            </VStack>
            <Pressable>
              <Ionicons name="create-outline" size={20} color="#666" />
            </Pressable>
          </HStack>

          {/* Member Status */}
          <Box bg="gradient.red" p={4} rounded="lg">
            <HStack justifyContent="space-between" alignItems="center">
              <VStack space={1}>
                <Text color="white" fontWeight="bold">
                  Thành viên SMEMBER
                </Text>
                <Text color="white" fontSize="sm">
                  Tích lũy để nhận ưu đãi
                </Text>
              </VStack>
              <Ionicons name="star" size={24} color="#ffd700" />
            </HStack>
          </Box>
        </VStack>

        {/* Menu Items */}
        <VStack px={4} space={1}>
          {menuItems.map((item, index) => (
            <Box key={index}>
              <Pressable onPress={item.onPress}>
                <HStack
                  alignItems="center"
                  justifyContent="space-between"
                  py={4}
                  px={2}
                >
                  <HStack alignItems="center" space={3}>
                    <Ionicons name={item.icon as any} size={24} color="#666" />
                    <Text fontSize="md">{item.title}</Text>
                  </HStack>
                  <Ionicons name="chevron-forward" size={20} color="#666" />
                </HStack>
              </Pressable>
              {index < menuItems.length - 1 && <Divider />}
            </Box>
          ))}
        </VStack>

        {/* Logout Button */}
        <VStack px={4} py={6} mt="auto">
          <Button
            onPress={handleLogout}
            variant="outline"
            borderColor="red.600"
            size="lg"
            _text={{ color: "red.600" }}
            _pressed={{ bg: "red.50" }}
            leftIcon={
              <Ionicons name="log-out-outline" size={20} color="#dc2626" />
            }
          >
            Đăng xuất
          </Button>
        </VStack>
      </VStack>
    </SafeAreaView>
  );
}
