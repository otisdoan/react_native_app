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
  Select,
} from "native-base";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Platform } from "react-native";

import { useAppDispatch } from "../../src/store/hooks";
import { registerUser } from "../../src/store/slices/authSlice";
import { RegisterFormType } from "../../src/types/forms";

export default function RegisterScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const toast = useToast();

  const [formData, setFormData] = useState<RegisterFormType>({
    full_name: "",
    phone: "",
    email: "",
    password: "",
    confirm_password: "",
    date_of_birth: "",
    gender: "male",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<RegisterFormType>>({});

  const validateForm = () => {
    const newErrors: Partial<RegisterFormType> = {};

    if (!formData.full_name) {
      newErrors.full_name = "Họ tên là bắt buộc";
    }

    if (!formData.phone) {
      newErrors.phone = "Số điện thoại là bắt buộc";
    } else if (!/^[0-9]{10}$/.test(formData.phone)) {
      newErrors.phone = "Số điện thoại không hợp lệ";
    }

    if (!formData.email) {
      newErrors.email = "Email là bắt buộc";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email không hợp lệ";
    }

    if (!formData.password) {
      newErrors.password = "Mật khẩu là bắt buộc";
    } else if (formData.password.length < 6) {
      newErrors.password = "Mật khẩu phải có ít nhất 6 ký tự";
    }

    if (!formData.confirm_password) {
      newErrors.confirm_password = "Xác nhận mật khẩu là bắt buộc";
    } else if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = "Mật khẩu xác nhận không khớp";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      await dispatch(registerUser(formData)).unwrap();
      toast.show({
        description: "Đăng ký thành công! Vui lòng đăng nhập.",
        status: "success",
      });
      router.push("/login");
    } catch (error: any) {
      toast.show({
        description: error || "Đăng ký thất bại",
        status: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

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
                Đăng ký
              </Text>
              <Box width={24} />
            </HStack>

            <VStack flex={1} px={4} py={6} space={4}>
              <Text
                fontSize="xl"
                fontWeight="bold"
                textAlign="center"
                color="red.600"
              >
                Đăng ký tài khoản SMEMBER
              </Text>

              <VStack space={4}>
                <FormControl isInvalid={!!errors.full_name}>
                  <FormControl.Label>Họ và tên</FormControl.Label>
                  <Input
                    value={formData.full_name}
                    onChangeText={(text) =>
                      setFormData({ ...formData, full_name: text })
                    }
                    placeholder="Nhập họ và tên của bạn"
                    size="lg"
                  />
                  <FormControl.ErrorMessage>
                    {errors.full_name}
                  </FormControl.ErrorMessage>
                </FormControl>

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

                <FormControl isInvalid={!!errors.email}>
                  <FormControl.Label>Email</FormControl.Label>
                  <Input
                    value={formData.email}
                    onChangeText={(text) =>
                      setFormData({ ...formData, email: text })
                    }
                    placeholder="Nhập email của bạn"
                    keyboardType="email-address"
                    size="lg"
                  />
                  <FormControl.ErrorMessage>
                    {errors.email}
                  </FormControl.ErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.password}>
                  <FormControl.Label>Mật khẩu</FormControl.Label>
                  <Input
                    value={formData.password}
                    onChangeText={(text) =>
                      setFormData({ ...formData, password: text })
                    }
                    placeholder="Nhập mật khẩu của bạn"
                    type="password"
                    size="lg"
                  />
                  <FormControl.ErrorMessage>
                    {errors.password}
                  </FormControl.ErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.confirm_password}>
                  <FormControl.Label>Xác nhận mật khẩu</FormControl.Label>
                  <Input
                    value={formData.confirm_password}
                    onChangeText={(text) =>
                      setFormData({ ...formData, confirm_password: text })
                    }
                    placeholder="Nhập lại mật khẩu của bạn"
                    type="password"
                    size="lg"
                  />
                  <FormControl.ErrorMessage>
                    {errors.confirm_password}
                  </FormControl.ErrorMessage>
                </FormControl>

                <FormControl>
                  <FormControl.Label>Ngày sinh</FormControl.Label>
                  <Input
                    value={formData.date_of_birth}
                    onChangeText={(text) =>
                      setFormData({ ...formData, date_of_birth: text })
                    }
                    placeholder="DD/MM/YYYY"
                    size="lg"
                  />
                </FormControl>

                <FormControl>
                  <FormControl.Label>Giới tính</FormControl.Label>
                  <Select
                    selectedValue={formData.gender}
                    onValueChange={(value) =>
                      setFormData({
                        ...formData,
                        gender: value as "male" | "female" | "other",
                      })
                    }
                    placeholder="Chọn giới tính"
                    size="lg"
                  >
                    <Select.Item label="Nam" value="male" />
                    <Select.Item label="Nữ" value="female" />
                    <Select.Item label="Khác" value="other" />
                  </Select>
                </FormControl>

                <Button
                  onPress={handleRegister}
                  isLoading={isLoading}
                  bg="red.600"
                  size="lg"
                  _pressed={{ bg: "red.700" }}
                  mt={4}
                >
                  Đăng ký
                </Button>

                <Box
                  bg="blue.50"
                  p={3}
                  rounded="lg"
                  borderWidth={1}
                  borderColor="blue.200"
                >
                  <Text fontSize="xs" color="blue.700" textAlign="center">
                    Bằng cách đăng ký, bạn đồng ý với{" "}
                    <Text color="blue.600" underline>
                      Điều khoản sử dụng
                    </Text>{" "}
                    và{" "}
                    <Text color="blue.600" underline>
                      Chính sách bảo mật
                    </Text>{" "}
                    của CellphoneS
                  </Text>
                </Box>

                <VStack alignItems="center" space={2} mt={4}>
                  <HStack alignItems="center" space={1}>
                    <Text color="gray.500">Bạn đã có tài khoản?</Text>
                    <Pressable onPress={() => router.push("/login")}>
                      <Text color="red.600" fontWeight="bold">
                        Đăng nhập ngay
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
