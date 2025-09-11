import React, { useState } from "react";
import {
  Box,
  VStack,
  HStack,
  Text,
  Button,
  Input,
  FormControl,
  Pressable,
  useToast,
  KeyboardAvoidingView,
  ScrollView,
} from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Platform } from "react-native";

import { useAppDispatch } from "../../src/store/hooks";
import { loginUser } from "../../src/store/slices/authSlice";
import { LoginFormType } from "../../src/types/forms";

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();

  const [formData, setFormData] = useState<LoginFormType>({
    phone: "",
    password_login: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<LoginFormType>>({});

  const validateForm = () => {
    const newErrors: Partial<LoginFormType> = {};

    if (!formData.phone) {
      newErrors.phone = "Số điện thoại là bắt buộc";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Số điện thoại không hợp lệ";
    }

    if (!formData.password_login) {
      newErrors.password_login = "Mật khẩu là bắt buộc";
    } else if (formData.password_login.length < 6) {
      newErrors.password_login = "Mật khẩu phải có ít nhất 6 ký tự";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const result = await dispatch(loginUser(formData)).unwrap();
      toast.show({
        description: "Đăng nhập thành công!",
        status: "success",
      });
      router.replace("/(tabs)");
    } catch (error: any) {
      toast.show({
        description: error || "Đăng nhập thất bại",
        status: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const promotions = [
    "Chiết khấu đến 5% khi mua các sản phẩm tại CellphoneS",
    "Miễn phí giao hàng cho thành viên SMEM, SVIP và cho đơn hàng từ 300.000đ",
    "Tặng voucher sinh nhật đến 500.000đ cho khách hàng thành viên",
    "Trợ giá thu cũ lên đời đến 1 triệu",
    "Thăng hạng nhận voucher đến 300.000đ",
    "Đặc quyền S-Student/S-Teacher ưu đãi thêm đến 10%",
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f7f7f8" }}>
      <KeyboardAvoidingView
        flex={1}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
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
              <Text fontSize="lg" fontWeight="bold">
                Đăng nhập
              </Text>
              <Box width={24} />
            </HStack>

            <VStack flex={1} px={4} py={6} space={4}>
              {/* Logo Section */}
              <VStack alignItems="center" space={3}>
                <HStack space={2}>
                  <Box bg="red.600" px={3} py={2} rounded="md">
                    <Text color="white" fontSize="xs" fontWeight="bold">
                      CellphoneS
                    </Text>
                  </Box>
                  <Box bg="red.600" px={3} py={2} rounded="md">
                    <Text color="white" fontSize="xs" fontWeight="bold">
                      DiệnThoạiVui
                    </Text>
                  </Box>
                </HStack>

                <VStack alignItems="center">
                  <HStack alignItems="baseline">
                    <Text fontSize="xl" textAlign="center">
                      Nhập hội khách hàng thành viên
                    </Text>
                    <Text
                      fontSize="2xl"
                      fontWeight="bold"
                      color="red.600"
                      ml={2}
                    >
                      SMEMBER
                    </Text>
                  </HStack>
                  <Text fontSize="md" textAlign="center" color="gray.600">
                    Để không bỏ lỡ các ưu đãi hấp dẫn từ CellphoneS
                  </Text>
                </VStack>
              </VStack>

              {/* Benefits */}
              <Box bg="gray.100" p={4} rounded="2xl">
                <VStack space={2}>
                  {promotions.map((promotion, index) => (
                    <HStack key={index} alignItems="flex-start" space={2}>
                      <Ionicons name="gift" size={20} color="#dc2626" />
                      <Text flex={1} fontSize="xs" color="gray.700">
                        {promotion}
                      </Text>
                    </HStack>
                  ))}
                  <Pressable mt={2}>
                    <HStack
                      alignItems="center"
                      justifyContent="center"
                      space={1}
                    >
                      <Text color="red.600" fontSize="sm">
                        Xem chi tiết chính sách ưu đãi Smember
                      </Text>
                      <Ionicons
                        name="chevron-forward"
                        size={16}
                        color="#dc2626"
                      />
                    </HStack>
                  </Pressable>
                </VStack>
              </Box>

              {/* Login Form */}
              <VStack space={4}>
                <Text
                  fontSize="xl"
                  fontWeight="bold"
                  textAlign="center"
                  color="red.600"
                >
                  Đăng nhập SMEMBER
                </Text>

                <FormControl isInvalid={!!errors.phone}>
                  <FormControl.Label>Số điện thoại</FormControl.Label>
                  <Input
                    value={formData.phone}
                    onChangeText={(text) =>
                      setFormData({ ...formData, phone: text })
                    }
                    placeholder="Nhập số điện thoại của bạn"
                    keyboardType="phone-pad"
                    size="lg"
                  />
                  <FormControl.ErrorMessage>
                    {errors.phone}
                  </FormControl.ErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.password_login}>
                  <FormControl.Label>Mật khẩu</FormControl.Label>
                  <Input
                    value={formData.password_login}
                    onChangeText={(text) =>
                      setFormData({ ...formData, password_login: text })
                    }
                    placeholder="Nhập mật khẩu của bạn"
                    type="password"
                    size="lg"
                  />
                  <FormControl.ErrorMessage>
                    {errors.password_login}
                  </FormControl.ErrorMessage>
                </FormControl>

                <Box
                  bg="blue.50"
                  p={3}
                  rounded="lg"
                  borderWidth={1}
                  borderColor="blue.200"
                >
                  <Text fontSize="xs" color="blue.700">
                    Trải nghiệm đăng nhập liền mạch giữa CellphoneS và Điện
                    Thoại Vui, ưu tiên dùng tài khoản CellphoneS (nếu có)
                  </Text>
                </Box>

                <Button
                  onPress={handleLogin}
                  isLoading={isLoading}
                  bg="red.600"
                  size="lg"
                  _pressed={{ bg: "red.700" }}
                >
                  Đăng nhập
                </Button>

                <Pressable>
                  <Text textAlign="center" color="blue.600">
                    Quên mật khẩu?
                  </Text>
                </Pressable>

                {/* Social Login */}
                <VStack space={3}>
                  <Text textAlign="center" color="gray.500">
                    Hoặc đăng nhập bằng
                  </Text>

                  <HStack space={3}>
                    <Button
                      flex={1}
                      variant="outline"
                      leftIcon={<Ionicons name="logo-google" size={20} />}
                    >
                      Google
                    </Button>
                    <Button
                      flex={1}
                      variant="outline"
                      leftIcon={<Ionicons name="logo-facebook" size={20} />}
                    >
                      Facebook
                    </Button>
                  </HStack>
                </VStack>

                <VStack alignItems="center" space={2} mt={8}>
                  <HStack alignItems="center" space={1}>
                    <Text color="gray.500">Bạn chưa có tài khoản?</Text>
                    <Pressable onPress={() => router.push("/register")}>
                      <Text color="red.600" fontWeight="bold">
                        Đăng ký ngay
                      </Text>
                    </Pressable>
                  </HStack>
                </VStack>
              </VStack>
            </VStack>
          </VStack>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
